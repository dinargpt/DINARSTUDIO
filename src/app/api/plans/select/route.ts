import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { PLANS } from '@/lib/constants';
import { sendPlanSelectedEmails } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const { plan: planId } = await request.json();

    const plan = PLANS.find((p) => p.id === planId);
    if (!plan) {
      return NextResponse.json({ error: 'Plan invalide' }, { status: 400 });
    }

    // Cancel any existing active subscriptions
    await supabase
      .from('subscriptions')
      .update({ status: 'cancelled' })
      .eq('user_id', user.id)
      .eq('status', 'active');

    // Create new subscription
    const now = new Date();
    const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const { error: subError } = await supabase
      .from('subscriptions')
      .insert({
        user_id: user.id,
        plan: planId,
        status: 'active',
        current_period_start: now.toISOString(),
        current_period_end: periodEnd.toISOString(),
      });

    if (subError) {
      console.error('Subscription insert error:', subError);
      return NextResponse.json({ error: 'Erreur lors de la création de l\'abonnement' }, { status: 500 });
    }

    // Get current credit balance
    const { data: creditData } = await supabase
      .from('credits')
      .select('amount')
      .eq('user_id', user.id);

    const currentBalance = (creditData || []).reduce((sum, row) => sum + row.amount, 0);
    const newBalance = Math.max(0, currentBalance) + plan.credits;

    // Add credits
    await supabase.from('credits').insert({
      user_id: user.id,
      amount: plan.credits,
      type: 'subscription',
      description: `Abonnement ${plan.name} - ${plan.credits} crédits`,
      balance_after: newBalance,
    });

    // Send notification emails (non-blocking)
    sendPlanSelectedEmails({
      userEmail: user.email ?? '',
      planName:  plan.name,
      planPrice: plan.price,
      credits:   plan.credits,
    }).catch(err => console.error('Email notification error:', err));

    return NextResponse.json({
      success: true,
      plan: plan.name,
      credits: plan.credits,
      new_balance: newBalance,
    });
  } catch (error) {
    console.error('Plan select error:', error);
    return NextResponse.json({ error: 'Erreur interne' }, { status: 500 });
  }
}
