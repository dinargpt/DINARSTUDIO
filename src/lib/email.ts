import { Resend } from 'resend';

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const ADMIN_EMAIL = 'adilamroune@gmail.com';
const FROM_EMAIL  = 'DinarStudio <noreply@dinarstudio.com>';

export async function sendPlanSelectedEmails(params: {
  userEmail: string;
  planName:  string;
  planPrice: number;
  credits:   number;
}) {
  const { userEmail, planName, planPrice, credits } = params;

  const userHtml = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#050508;font-family:'Plus Jakarta Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050508;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0e0e14;border-radius:16px;border:1px solid rgba(124,58,237,0.2);overflow:hidden;max-width:560px;width:100%;">

        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#7C3AED,#A855F7);padding:32px 40px;text-align:center;">
          <p style="margin:0;font-size:22px;font-weight:700;color:#fff;letter-spacing:-0.02em;">DinarStudio</p>
          <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.7);">Génération Vidéo IA</p>
        </td></tr>

        <!-- Body -->
        <tr><td style="padding:36px 40px;">
          <p style="margin:0 0 20px;font-size:20px;font-weight:700;color:#f0f0ff;">Votre demande d'abonnement a été reçue ✅</p>
          <p style="margin:0 0 16px;font-size:14px;color:rgba(240,240,255,0.6);line-height:1.7;">
            Merci d'avoir choisi DinarStudio ! Votre sélection de plan a bien été enregistrée.
          </p>

          <!-- Plan box -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.25);border-radius:12px;margin:24px 0;">
            <tr><td style="padding:20px 24px;">
              <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:rgba(240,240,255,0.35);text-transform:uppercase;letter-spacing:0.08em;">Plan sélectionné</p>
              <p style="margin:0 0 4px;font-size:20px;font-weight:700;color:#f0f0ff;">${planName}</p>
              <p style="margin:0;font-size:14px;color:#A855F7;font-weight:600;">${planPrice.toLocaleString('fr-DZ')} DZD/mois · ${credits} crédits</p>
            </td></tr>
          </table>

          <!-- Alert pill -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(251,191,36,0.08);border:1px solid rgba(251,191,36,0.25);border-radius:12px;margin:0 0 24px;">
            <tr><td style="padding:16px 20px;">
              <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#fbbf24;">📩 Prochaine étape — Paiement</p>
              <p style="margin:0;font-size:13px;color:rgba(240,240,255,0.6);line-height:1.6;">
                Notre équipe va vous contacter dans les <strong style="color:#f0f0ff;">24 heures</strong> pour finaliser votre paiement en dinars algériens (CIB, Edahabia ou Chargily).
              </p>
            </td></tr>
          </table>

          <p style="margin:0 0 8px;font-size:13px;color:rgba(240,240,255,0.5);line-height:1.7;">
            Vous pouvez également nous contacter directement à :
          </p>
          <p style="margin:0 0 24px;font-size:13px;">
            <a href="mailto:contact@dinarstudio.com" style="color:#A855F7;text-decoration:none;font-weight:600;">contact@dinarstudio.com</a>
          </p>

          <p style="margin:0;font-size:13px;color:rgba(240,240,255,0.4);line-height:1.7;">
            À très bientôt,<br>
            <strong style="color:rgba(240,240,255,0.7);">L'équipe DinarStudio</strong>
          </p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:20px 40px;border-top:1px solid rgba(124,58,237,0.1);text-align:center;">
          <p style="margin:0;font-size:11px;color:rgba(240,240,255,0.2);">
            DinarStudio · Algérie · <a href="https://dinarstudio.vercel.app" style="color:rgba(168,85,247,0.5);text-decoration:none;">dinarstudio.vercel.app</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const adminHtml = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#050508;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050508;padding:40px 20px;">
    <tr><td align="center">
      <table width="520" cellpadding="0" cellspacing="0" style="background:#0e0e14;border-radius:16px;border:1px solid rgba(124,58,237,0.3);overflow:hidden;max-width:520px;width:100%;">

        <tr><td style="background:rgba(124,58,237,0.15);padding:24px 32px;border-bottom:1px solid rgba(124,58,237,0.2);">
          <p style="margin:0;font-size:16px;font-weight:700;color:#f0f0ff;">🔔 Nouveau membre DinarStudio</p>
        </td></tr>

        <tr><td style="padding:28px 32px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);border-radius:10px;margin-bottom:20px;">
            <tr><td style="padding:16px 20px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:rgba(240,240,255,0.35);text-transform:uppercase;letter-spacing:0.08em;">Email utilisateur</p>
              <p style="margin:0;font-size:15px;font-weight:600;color:#f0f0ff;">${userEmail}</p>
            </td></tr>
          </table>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);border-radius:10px;">
            <tr><td style="padding:16px 20px;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:rgba(240,240,255,0.35);text-transform:uppercase;letter-spacing:0.08em;">Plan choisi</p>
              <p style="margin:0 0 4px;font-size:18px;font-weight:700;color:#A855F7;">${planName}</p>
              <p style="margin:0;font-size:13px;color:rgba(240,240,255,0.5);">${planPrice.toLocaleString('fr-DZ')} DZD/mois · ${credits} crédits</p>
            </td></tr>
          </table>

          <p style="margin:20px 0 0;font-size:13px;color:rgba(240,240,255,0.4);line-height:1.6;">
            Contactez cet utilisateur pour finaliser le paiement.
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const resend = getResend();
  if (!resend) {
    console.warn('RESEND_API_KEY not set — skipping email notifications');
    return { ok: false };
  }

  const results = await Promise.allSettled([
    resend.emails.send({
      from:    FROM_EMAIL,
      to:      userEmail,
      subject: `✅ DinarStudio — Votre plan ${planName} est en cours d'activation`,
      html:    userHtml,
    }),
    resend.emails.send({
      from:    FROM_EMAIL,
      to:      ADMIN_EMAIL,
      subject: `🔔 Nouveau membre : ${userEmail} → Plan ${planName}`,
      html:    adminHtml,
    }),
  ]);

  const errors = results
    .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
    .map(r => r.reason);

  if (errors.length) {
    console.error('Email send errors:', errors);
  }

  return { ok: errors.length === 0 };
}
