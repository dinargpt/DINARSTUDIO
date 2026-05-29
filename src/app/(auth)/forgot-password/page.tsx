'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Loader2, Mail, ArrowLeft, CheckCircle2, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const INPUT_STYLE: React.CSSProperties = {
  width: '100%', padding: '12px 14px 12px 42px', borderRadius: 11,
  background: 'rgba(124,58,237,0.06)',
  border: '1px solid rgba(124,58,237,0.18)',
  color: '#f0f0ff', fontSize: 14, outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s, background 0.15s',
};

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) { toast.error(error.message); return; }
      setSent(true);
    } catch {
      toast.error("Erreur lors de l'envoi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#050508', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', boxShadow: '0 0 16px rgba(124,58,237,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>D</span>
            </div>
            <span style={{ color: '#f0f0ff', fontWeight: 700, fontSize: 16 }}>Dinar<span style={{ color: '#A855F7' }}>Studio</span></span>
          </Link>
        </div>

        {sent ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle2 style={{ width: 28, height: 28, color: '#A855F7' }} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f0f0ff', marginBottom: 8 }}>Email envoyé !</h2>
            <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.45)', marginBottom: 28, lineHeight: 1.65 }}>
              Un lien de réinitialisation a été envoyé à{' '}
              <strong style={{ color: '#f0f0ff' }}>{email}</strong>
            </p>
            <Link href="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)', color: 'rgba(240,240,255,0.65)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
              <ArrowLeft style={{ width: 14, height: 14 }} />
              Retour à la connexion
            </Link>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 28 }}>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 6 }}>
                Mot de passe oublié
              </h1>
              <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.4)' }}>
                Entrez votre email pour recevoir un lien de réinitialisation
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'rgba(240,240,255,0.4)', marginBottom: 7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Adresse email
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(168,85,247,0.4)', pointerEvents: 'none' }} />
                  <input
                    type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    style={INPUT_STYLE}
                    onFocus={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.5)'; e.currentTarget.style.background = 'rgba(124,58,237,0.1)'; }}
                    onBlur={e =>  { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.18)'; e.currentTarget.style.background = 'rgba(124,58,237,0.06)'; }}
                  />
                </div>
              </div>

              <button
                type="submit" disabled={loading}
                className="shimmer-btn"
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '14px 20px', borderRadius: 12, border: 'none',
                  color: '#fff', fontSize: 14, fontWeight: 700,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.6 : 1,
                  boxShadow: '0 0 24px rgba(124,58,237,0.35)',
                  marginTop: 4,
                }}
              >
                {loading
                  ? <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />Envoi...</>
                  : <><Zap style={{ width: 16, height: 16 }} fill="currentColor" />Envoyer le lien</>
                }
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Link href="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#A855F7', textDecoration: 'none', fontWeight: 500 }}>
                <ArrowLeft style={{ width: 13, height: 13 }} />
                Retour à la connexion
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
