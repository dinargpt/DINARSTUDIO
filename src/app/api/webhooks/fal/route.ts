import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import type { Generation, Credit } from '@/types';

function createAdminClient() {
  return createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Fal webhook received:', JSON.stringify(body, null, 2));

    const { request_id, status, payload, error } = body;

    if (!request_id) {
      return NextResponse.json({ error: 'Missing request_id' }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Find the generation by fal_prediction_id
    const { data: generationData, error: findError } = await supabase
      .from('generations')
      .select('*')
      .eq('fal_prediction_id', request_id)
      .single();

    if (findError || !generationData) {
      console.error('Generation not found for request_id:', request_id);
      return NextResponse.json({ error: 'Generation not found' }, { status: 404 });
    }

    const generation = generationData as Generation;

    if (status === 'OK' || status === 'COMPLETED') {
      // Extract video URL from payload
      let videoUrl: string | null = null;

      if (payload?.video?.url) {
        videoUrl = payload.video.url;
      } else if (payload?.video_url) {
        videoUrl = payload.video_url;
      } else if (payload?.output?.video?.url) {
        videoUrl = payload.output.video.url;
      }

      // Update generation with completed status
      await supabase
        .from('generations')
        .update({
          status: 'completed',
          video_url: videoUrl,
          updated_at: new Date().toISOString(),
        })
        .eq('id', generation.id);

    } else if (status === 'ERROR' || status === 'FAILED') {
      const errorMessage = error?.message || error?.error || 'Erreur lors de la génération';

      // Update generation with failed status
      await supabase
        .from('generations')
        .update({
          status: 'failed',
          error_message: errorMessage,
          updated_at: new Date().toISOString(),
        })
        .eq('id', generation.id);

      // Rollback credits
      const creditCost = generation.duration === 10 ? 2 : 1;

      // Get current balance
      const { data: creditData } = await supabase
        .from('credits')
        .select('amount')
        .eq('user_id', generation.user_id);

      const credits = (creditData || []) as Pick<Credit, 'amount'>[];
      const currentBalance = credits.reduce((sum, row) => sum + row.amount, 0);
      const newBalance = currentBalance + creditCost;

      await supabase.from('credits').insert({
        user_id: generation.user_id,
        amount: creditCost,
        type: 'bonus',
        description: `Remboursement - Échec génération ${generation.id.slice(0, 8)}`,
        balance_after: newBalance,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Allow GET for webhook verification
export async function GET() {
  return NextResponse.json({ status: 'ok', service: 'DinarStudio Fal Webhook' });
}
