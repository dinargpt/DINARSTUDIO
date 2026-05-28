import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { submitVideoGeneration } from '@/lib/fal';
import { getCreditCostVideo } from '@/config/credit-costs';
import { getFalModel } from '@/lib/constants';
import type { GenerateRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const body: GenerateRequest = await request.json();
    const { prompt, style, duration = 5, format = '9:16', quality = 'standard', image_url } = body;

    if (!prompt || prompt.trim().length < 10) {
      return NextResponse.json(
        { error: 'La description doit faire au moins 10 caractères' },
        { status: 400 }
      );
    }

    const isImageToVideo = !!image_url;
    // Kling max is 10s — cap cost calculation at actual billed duration
    const billedDuration = Math.min(duration, 10);
    const creditCost = getCreditCostVideo(quality, billedDuration, isImageToVideo);

    // Check credit balance
    const { data: creditData } = await supabase
      .from('credits')
      .select('amount')
      .eq('user_id', user.id);

    const balance = (creditData || []).reduce((sum, row) => sum + row.amount, 0);

    if (balance < creditCost) {
      return NextResponse.json(
        { error: `Crédits insuffisants. Il vous faut ${creditCost} crédit(s), vous en avez ${balance}.` },
        { status: 402 }
      );
    }

    // Build the full prompt with style
    const fullPrompt = style
      ? `${prompt.trim()}, style ${style}`
      : prompt.trim();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');
    const webhookUrl = `${appUrl}/api/webhooks/fal`;

    // Kling API supports max 10s — map 15s/20s to 10s
    const falDuration = Math.min(duration, 10) as 5 | 10;

    // Submit to fal.ai
    const falModel = getFalModel(quality, isImageToVideo);
    let falResult;
    try {
      falResult = await submitVideoGeneration(
        {
          prompt: fullPrompt,
          duration: falDuration.toString() as '5' | '10',
          aspect_ratio: format === '16:9' ? '16:9' : format === '1:1' ? '1:1' : '9:16',
          ...(image_url ? { image_url } : {}),
        },
        webhookUrl,
        falModel
      );
    } catch (falError) {
      console.error('Fal.ai error:', falError);
      return NextResponse.json(
        { error: 'Erreur lors de la connexion au service IA. Veuillez réessayer.' },
        { status: 503 }
      );
    }

    // Insert generation record
    const { data: generation, error: genError } = await supabase
      .from('generations')
      .insert({
        user_id: user.id,
        prompt: prompt.trim(),
        style: style || null,
        duration: falDuration,
        format,
        fal_prediction_id: falResult.request_id,
        status: 'processing',
        source_image_url: image_url || null,
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      })
      .select()
      .single();

    if (genError) {
      console.error('Generation insert error:', genError);
      return NextResponse.json({ error: 'Erreur base de données' }, { status: 500 });
    }

    // Deduct credits
    const newBalance = balance - creditCost;
    await supabase.from('credits').insert({
      user_id: user.id,
      amount: -creditCost,
      type: 'usage',
      description: `Génération vidéo ${duration}s - ${generation.id.slice(0, 8)}`,
      balance_after: newBalance,
    });

    return NextResponse.json({
      generation_id: generation.id,
      fal_prediction_id: falResult.request_id,
      status: 'processing',
      message: 'Génération démarrée',
      generation,
    });
  } catch (error) {
    console.error('Generate API error:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
