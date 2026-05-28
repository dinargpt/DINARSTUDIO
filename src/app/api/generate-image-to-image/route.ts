import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { falClient } from '@/lib/fal';
import { IMAGE_TO_IMAGE_COSTS } from '@/config/credit-costs';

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
  standard: IMAGE_TO_IMAGE_COSTS['flux-dev'],   // 30
  pro:      IMAGE_TO_IMAGE_COSTS['flux-pro'],   // 50
};

const MODELS: Record<string, string> = {
  standard: 'fal-ai/flux/dev/image-to-image',
  pro:      'fal-ai/flux-pro/v1.1',
};

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const body = await request.json();
    const {
      image_url,
      prompt,
      quality   = 'standard',
      format    = '1:1',
      count     = 1,
      strength  = 0.75,
    } = body as {
      image_url: string;
      prompt: string;
      quality?: string;
      format?: string;
      count?: number;
      strength?: number;
    };

    if (!image_url) {
      return NextResponse.json({ error: 'Image source requise' }, { status: 400 });
    }
    if (!prompt || prompt.trim().length < 5) {
      return NextResponse.json({ error: 'Description trop courte (5 caractères min)' }, { status: 400 });
    }

    const clampedCount    = Math.max(1, Math.min(4, Math.floor(count)));
    const clampedStrength = Math.max(0.1, Math.min(1.0, strength));
    const tier            = quality === 'pro' ? 'pro' : 'standard';
    const creditCost      = CREDIT_COSTS[tier] * clampedCount;

    // Check balance
    const { data: creditData } = await supabase.from('credits').select('amount').eq('user_id', user.id);
    const balance = (creditData || []).reduce((s: number, r: { amount: number }) => s + r.amount, 0);
    if (balance < creditCost) {
      return NextResponse.json(
        { error: `Crédits insuffisants (besoin: ${creditCost}, disponible: ${balance})` },
        { status: 402 }
      );
    }

    const model     = MODELS[tier];
    const imageSize = FORMAT_MAP[format] || 'square_hd';

    // Build model-specific input
    const falInput: Record<string, unknown> = {
      prompt:      prompt.trim(),
      image_url,
      image_size:  imageSize,
      num_images:  clampedCount,
      enable_safety_checker: true,
      output_format: 'jpeg',
    };

    if (tier === 'standard') {
      // Flux Dev i2i supports strength directly
      falInput.strength            = clampedStrength;
      falInput.num_inference_steps = 28;
    } else {
      // Flux Pro v1.1 uses image conditioning (guidance_scale maps to transform intensity)
      falInput.guidance_scale    = Math.round(1 + (1 - clampedStrength) * 9); // invert: low strength → high guidance
      falInput.safety_tolerance  = '2';
    }

    const result = await falClient.subscribe(model, { input: falInput });

    const output = result.data as { images?: { url: string }[] };
    if (!output?.images?.length) {
      return NextResponse.json({ error: 'Aucune image générée' }, { status: 500 });
    }

    // Upload results to generated-images bucket
    const admin       = adminClient();
    const finalUrls: string[] = [];

    for (const img of output.images) {
      try {
        const imgRes     = await fetch(img.url);
        const arrayBuf   = await imgRes.arrayBuffer();
        const buffer     = Buffer.from(arrayBuf);
        const path       = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;

        const { error: uploadErr } = await admin.storage
          .from('generated-images')
          .upload(path, buffer, { contentType: 'image/jpeg', upsert: false });

        if (uploadErr) {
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
          .insert({ user_id: user.id, prompt: prompt.trim(), image_url: url, source_image_url: image_url, format, quality: tier, free_edits_used: 0 })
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
      user_id:     user.id,
      amount:      -creditCost,
      type:        'usage',
      description: `Image-to-Image ${format} ×${clampedCount} (${tier})`,
      balance_after: newBalance,
    });

    return NextResponse.json({
      images:       finalUrls,
      image_ids:    imageIds,
      source_image: image_url,
      prompt:       prompt.trim(),
      format,
      quality:      tier,
      count:        clampedCount,
      credits_used: creditCost,
    });

  } catch (err) {
    console.error('generate-image-to-image error:', err);
    return NextResponse.json({ error: 'Erreur lors de la génération' }, { status: 500 });
  }
}
