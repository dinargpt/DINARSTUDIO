import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { falClient } from '@/lib/fal';
import { PHOTO_COSTS } from '@/config/credit-costs';

function adminClient() {
  return createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

const FORMAT_MAP: Record<string, string> = {
  '1:1':  'square_hd',
  '16:9': 'landscape_16_9',
  '9:16': 'portrait_16_9',
  '4:3':  'landscape_4_3',
};

const CREDIT_COSTS: Record<string, number> = {
  standard: PHOTO_COSTS['flux-dev'],   // 20
  pro:      PHOTO_COSTS['flux-pro'],   // 35
};
const MODELS: Record<string, string> = {
  standard: 'fal-ai/flux/dev',
  pro:      'fal-ai/flux-pro',
};

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const body = await request.json();
    const { prompt, quality = 'standard', format = '1:1', count = 1 } = body as {
      prompt: string;
      quality?: string;
      format?: string;
      count?: number;
    };

    if (!prompt || prompt.trim().length < 5) {
      return NextResponse.json({ error: 'Description trop courte (5 caractères min)' }, { status: 400 });
    }

    const clampedCount = Math.max(1, Math.min(4, Math.floor(count)));
    const tier = quality === 'pro' ? 'pro' : 'standard';
    const creditCost = CREDIT_COSTS[tier] * clampedCount;

    // Check balance
    const { data: creditData } = await supabase.from('credits').select('amount').eq('user_id', user.id);
    const balance = (creditData || []).reduce((s: number, r: { amount: number }) => s + r.amount, 0);
    if (balance < creditCost) {
      return NextResponse.json(
        { error: `Crédits insuffisants (besoin: ${creditCost}, disponible: ${balance})` },
        { status: 402 }
      );
    }

    const model = MODELS[tier];
    const imageSize = FORMAT_MAP[format] || 'square_hd';

    // Call fal.ai synchronously — Flux is fast (~10-30s)
    const result = await falClient.subscribe(model, {
      input: {
        prompt: prompt.trim(),
        image_size: imageSize,
        num_images: clampedCount,
        enable_safety_checker: true,
        output_format: 'jpeg',
        num_inference_steps: tier === 'pro' ? 28 : 28,
      },
    });

    const output = result.data as { images?: { url: string }[] };
    if (!output?.images?.length) {
      return NextResponse.json({ error: 'Aucune image générée' }, { status: 500 });
    }

    // Upload to Supabase storage (bucket: generated-images)
    const admin = adminClient();
    const finalUrls: string[] = [];

    for (const img of output.images) {
      try {
        const imgRes = await fetch(img.url);
        const arrayBuffer = await imgRes.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;

        const { error: uploadErr } = await admin.storage
          .from('generated-images')
          .upload(path, buffer, { contentType: 'image/jpeg', upsert: false });

        if (uploadErr) {
          // Bucket may not exist or upload failed — fall back to fal.ai URL
          finalUrls.push(img.url);
        } else {
          const { data: urlData } = admin.storage.from('generated-images').getPublicUrl(path);
          finalUrls.push(urlData.publicUrl);
        }
      } catch {
        finalUrls.push(img.url);
      }
    }

    // Save to image_generations table (enables free edit tracking)
    const imageIds: string[] = [];
    for (const url of finalUrls) {
      try {
        const { data: imgGen } = await admin
          .from('image_generations')
          .insert({ user_id: user.id, prompt: prompt.trim(), image_url: url, format, quality: tier, free_edits_used: 0 })
          .select('id')
          .single();
        imageIds.push(imgGen?.id ?? '');
      } catch {
        imageIds.push('');
      }
    }

    // Deduct credits
    const newBalance = balance - creditCost;
    await supabase.from('credits').insert({
      user_id: user.id,
      amount: -creditCost,
      type: 'usage',
      description: `Génération image ${format} ×${clampedCount} (${tier})`,
      balance_after: newBalance,
    });

    return NextResponse.json({
      images: finalUrls,
      image_ids: imageIds,
      prompt: prompt.trim(),
      format,
      quality: tier,
      count: clampedCount,
      credits_used: creditCost,
    });

  } catch (err) {
    console.error('generate-image error:', err);
    return NextResponse.json({ error: 'Erreur lors de la génération' }, { status: 500 });
  }
}
