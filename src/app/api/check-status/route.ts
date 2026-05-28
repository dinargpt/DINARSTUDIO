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

export async function POST(request: NextRequest) {
  let generation_id: string | undefined;

  try {
    const body = await request.json();
    generation_id = body.generation_id;

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

    const { data: gen } = await supabase
      .from('generations')
      .select('*')
      .eq('id', generation_id)
      .eq('user_id', user.id)
      .single();

    if (!gen) return NextResponse.json({ error: 'Introuvable' }, { status: 404 });

    // Return immediately for terminal statuses — no fal.ai call needed
    if (gen.status === 'completed' || gen.status === 'failed') {
      return NextResponse.json({ generation: gen });
    }

    const isI2V = !!gen.source_image_url;
    const models = [
      `fal-ai/kling-video/v1.6/standard/${isI2V ? 'image-to-video' : 'text-to-video'}`,
      `fal-ai/kling-video/v1.6/pro/${isI2V ? 'image-to-video' : 'text-to-video'}`,
    ];

    let falStatus = null;
    let usedModel = models[0];
    for (const model of models) {
      try {
        falStatus = await falClient.queue.status(model, {
          requestId: gen.fal_prediction_id,
          logs: false,
        });
        usedModel = model;
        break;
      } catch {
        continue;
      }
    }

    if (!falStatus) {
      return NextResponse.json({ generation: gen });
    }

    const admin = adminClient();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rawStatus = (falStatus as any).status as string;

    if (rawStatus === 'COMPLETED') {
      const result = await falClient.queue.result(usedModel, {
        requestId: gen.fal_prediction_id,
      });

      const output = result.data as Record<string, unknown>;
      let videoUrl: string | null = null;
      if ((output?.video as { url?: string })?.url) videoUrl = (output.video as { url: string }).url;
      else if (typeof output?.video_url === 'string') videoUrl = output.video_url;
      else if ((output?.output as { video?: { url?: string } })?.video?.url)
        videoUrl = (output.output as { video: { url: string } }).video.url;

      const { data: updated } = await admin
        .from('generations')
        .update({ status: 'completed', video_url: videoUrl, updated_at: new Date().toISOString() })
        .eq('id', generation_id)
        .select()
        .single();

      return NextResponse.json({ generation: updated });
    }

    if (rawStatus === 'FAILED' || rawStatus === 'ERROR') {
      const { data: updated } = await admin
        .from('generations')
        .update({ status: 'failed', updated_at: new Date().toISOString() })
        .eq('id', generation_id)
        .select()
        .single();

      return NextResponse.json({ generation: updated });
    }

    return NextResponse.json({ generation: gen });

  } catch (err) {
    // fal.ai 404 = job expired/not found — mark generation failed to stop client polling
    if ((err as { status?: number })?.status === 404 && generation_id) {
      try {
        const admin = adminClient();
        const { data: updated } = await admin
          .from('generations')
          .update({ status: 'failed', updated_at: new Date().toISOString() })
          .eq('id', generation_id)
          .select()
          .single();
        return NextResponse.json({ generation: updated ?? { id: generation_id, status: 'failed' } });
      } catch {
        return NextResponse.json({ generation: { id: generation_id, status: 'failed' } });
      }
    }

    console.error('check-status error:', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
