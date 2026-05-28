import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
    }

    const { data: transactions, error } = await supabase
      .from('credits')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: 'Erreur base de données' }, { status: 500 });
    }

    const balance = (transactions || []).reduce((sum, row) => sum + row.amount, 0);

    return NextResponse.json({
      balance: Math.max(0, balance),
      transactions: transactions || [],
    });
  } catch (error) {
    console.error('Credits API error:', error);
    return NextResponse.json({ error: 'Erreur interne' }, { status: 500 });
  }
}
