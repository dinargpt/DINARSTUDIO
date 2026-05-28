import { NextRequest, NextResponse } from 'next/server';

interface Payload {
  prenom:   string;
  nom:      string;
  email:    string;
  planName: string;
}

async function sendViaEmailJS(templateParams: Record<string, string>) {
  const body = {
    service_id:      process.env.EMAILJS_SERVICE_ID,
    template_id:     process.env.EMAILJS_TEMPLATE_ID,
    user_id:         process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    accessToken:     process.env.EMAILJS_PRIVATE_KEY,
    template_params: templateParams,
  };

  console.log('[EmailJS] Sending with service_id:', body.service_id, '| template_id:', body.template_id, '| to:', templateParams.to_email);

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', 'origin': 'http://localhost' },
    body:    JSON.stringify(body),
  });

  const text = await res.text();
  console.log('[EmailJS] Response:', res.status, text);

  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${text}`);
  return { status: res.status, body: text };
}

export async function POST(request: NextRequest) {
  try {
    const { prenom, nom, email, planName }: Payload = await request.json();

    const missing = ['EMAILJS_SERVICE_ID', 'EMAILJS_TEMPLATE_ID', 'NEXT_PUBLIC_EMAILJS_PUBLIC_KEY', 'EMAILJS_PRIVATE_KEY']
      .filter(k => !process.env[k]);

    if (missing.length) {
      console.warn('[EmailJS] Missing env vars:', missing.join(', '));
      return NextResponse.json({ ok: false, missing });
    }

    const fullName   = `${prenom} ${nom}`.trim();
    const adminEmail = process.env.ADMIN_EMAIL ?? 'adilamroune@gmail.com';

    const userMessage  = `Bonjour ${fullName},\n\nMerci de rejoindre DinarStudio !\n\nVotre plan ${planName} a bien été enregistré.\nNotre équipe vous contactera dans les 24h pour finaliser le paiement en dinars algériens (CIB, Edahabia ou Chargily Pay).\n\nÀ bientôt,\nL'équipe DinarStudio`;
    const adminMessage = `Nouveau membre inscrit !\n\nNom    : ${fullName}\nEmail  : ${email}\nPlan   : ${planName}\n\nContactez-le pour finaliser le paiement.`;

    const results = await Promise.allSettled([
      // Email utilisateur
      sendViaEmailJS({
        to_name:      fullName,
        to_email:     email,
        from_name:    'DinarStudio',
        reply_to:     'contact@dinarstudio.com',
        plan_name:    planName,
        user_name:    fullName,
        user_email:   email,
        subject:      `Bienvenue sur DinarStudio — Plan ${planName}`,
        message:      userMessage,
        html_message: userMessage.replace(/\n/g, '<br>'),
      }),
      // Email admin
      sendViaEmailJS({
        to_name:      'Admin DinarStudio',
        to_email:     adminEmail,
        from_name:    fullName,
        reply_to:     email,
        plan_name:    planName,
        user_name:    fullName,
        user_email:   email,
        subject:      `Nouveau membre : ${fullName} → ${planName}`,
        message:      adminMessage,
        html_message: adminMessage.replace(/\n/g, '<br>'),
      }),
    ]);

    results.forEach((r, i) => {
      if (r.status === 'rejected') console.error(`[EmailJS] Email ${i === 0 ? 'user' : 'admin'} FAILED:`, r.reason);
      else console.log(`[EmailJS] Email ${i === 0 ? 'user' : 'admin'} sent OK`);
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[EmailJS] Route error:', err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
