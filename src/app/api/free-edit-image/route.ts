import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { falClient } from '@/lib/fal';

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

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const body = await request.json();
    const { image_id, image_url, prompt, format = '1:1' } = body as {
      image_id: string;
      image_url: string;
      prompt: string;
      format?: string;
    };

    if (!image_id)    return NextResponse.json({ error: 'image_id requis' }, { status: 400 });
    if (!image_url)   return NextResponse.json({ error: 'image_url requis' }, { status: 400 });
    if (!prompt?.trim()) return NextResponse.json({ error: 'Prompt requis' }, { status: 400 });

    // Server-side guard: verify free_edits_used = 0 for this image, owned by this user
    const admin = adminClient();
    const { data: imgGen, error: fetchErr } = await admin
      .from('image_generations')
      .select('id, free_edits_used, user_id')
      .eq('id', image_id)
      .single();

    if (fetchErr || !imgGen) {
      return NextResponse.json({ error: 'Image introuvable' }, { status: 404 });
    }
    if (imgGen.user_id !== user.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 });
    }
    if (imgGen.free_edits_used >= 1) {
      return NextResponse.json({ error: 'Modification gratuite déjà utilisée pour cette image' }, { status: 403 });
    }

    // Call fal.ai — low strength (0.35) to keep coherence with original
    const imageSize = FORMAT_MAP[format] || 'square_hd';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await (falClient.subscribe as any)('fal-ai/flux/dev/image-to-image', {
      input: {
        prompt: prompt.trim(),
        image_url,
        strength: 0.35,
        image_size: imageSize,
        num_images: 1,
        num_inference_steps: 28,
        enable_safety_checker: true,
        output_format: 'jpeg',
      },
    });

    const output = result.data as { images?: { url: string }[] };
    if (!output?.images?.length) {
      return NextResponse.json({ error: 'Aucune image générée' }, { status: 500 });
    }

    // Upload result to generated-images bucket
    const finalUrls: string[] = [];
    for (const img of output.images) {
      try {
        const imgRes   = await fetch(img.url);
        const buffer   = Buffer.from(await imgRes.arrayBuffer());
        const path     = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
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

    // Save new image_generations records for the edited images
    const newImageIds: string[] = [];
    for (const url of finalUrls) {
      try {
        const { data: newGen } = await admin
          .from('image_generations')
          .insert({ user_id: user.id, prompt: prompt.trim(), image_url: url, source_image_url: image_url, format, quality: 'standard', free_edits_used: 0 })
          .select('id')
          .single();
        newImageIds.push(newGen?.id ?? '');
      } catch {
        newImageIds.push('');
      }
    }

    // Mark original image as edited (free_edits_used = 1)
    await admin
      .from('image_generations')
      .update({ free_edits_used: 1 })
      .eq('id', image_id);

    return NextResponse.json({
      images:    finalUrls,
      image_ids: newImageIds,
      prompt:    prompt.trim(),
      format,
    });

  } catch (err) {
    console.error('free-edit-image error:', err);
    return NextResponse.json({ error: 'Erreur lors de la modification' }, { status: 500 });
  }
}
