'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { PLANS_V2 } from '@/config/credit-costs';
import {
  Eye, EyeOff, Loader2, Check, Star,
  Mail, ArrowRight, Zap, CheckCircle2, RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';

/* ── Password strength ────────────────────────────── */
function getStrength(pw: string) {
  if (pw.length < 8)         return { level: 0, label: 'Trop court',  color: '#6b7280' };
  const hasUpper   = /[A-Z]/.test(pw);
  const hasNumber  = /[0-9]/.test(pw);
  const hasSpecial = /[^A-Za-z0-9]/.test(pw);
  const score      = (hasUpper ? 1 : 0) + (hasNumber ? 1 : 0) + (hasSpecial ? 1 : 0);
  if (score === 0) return { level: 1, label: 'Faible',  color: '#ef4444' };
  if (score === 1) return { level: 2, label: 'Moyen',   color: '#f59e0b' };
  return              { level: 3, label: 'Fort',    color: '#22c55e' };
}

const INPUT_STYLE: React.CSSProperties = {
  width: '100%', padding: '11px 14px', borderRadius: 10,
  background: 'rgba(124,58,237,0.06)',
  border: '1px solid rgba(124,58,237,0.18)',
  color: 'var(--text)', fontSize: 14, outline: 'none',
  boxSizing: 'border-box',
};

const LABEL_STYLE: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 700,
  color: 'var(--text-muted)', marginBottom: 6,
  letterSpacing: '0.08em', textTransform: 'uppercase',
};

/* ── Main component ───────────────────────────────── */
export default function SignupPage() {
  const [prenom,          setPrenom]          = useState('');
  const [nom,             setNom]             = useState('');
  const [email,           setEmail]           = useState('');
  const [password,        setPassword]        = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword,        setShowPassword]        = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedPlan,    setSelectedPlan]    = useState('creator');
  const [loading,         setLoading]         = useState(false);
  const [resending,       setResending]       = useState(false);
  const [success,         setSuccess]         = useState(false);

  const strength = getStrength(password);

  const sendEmails = useCallback(async (data: { prenom: string; nom: string; email: string; planName: string }) => {
    await fetch('/api/auth/send-emails', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(data),
    });
  }, []);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) { toast.error('Les mots de passe ne correspondent pas'); return; }
    if (password.length < 8)          { toast.error('Minimum 8 caractères'); return; }
    if (strength.level < 2)           { toast.error('Mot de passe trop faible — ajoutez chiffres ou majuscules'); return; }

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/app/select-plan`,
          data: { first_name: prenom, last_name: nom },
        },
      });

      if (error) {
        toast.error(error.message.includes('already registered')
          ? 'Cet email est déjà utilisé. Connectez-vous.'
          : error.message);
        return;
      }

      // Toujours afficher le succès si pas d'erreur
      const plan = PLANS_V2.find(p => p.id === selectedPlan);
      sendEmails({ prenom, nom, email, planName: plan?.name ?? selectedPlan }).catch(console.error);
      setSuccess(true);
    } catch {
      toast.error('Erreur lors de la création du compte');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const plan = PLANS_V2.find(p => p.id === selectedPlan);
      await sendEmails({ prenom, nom, email, planName: plan?.name ?? selectedPlan });
      toast.success('Email renvoyé !');
    } catch {
      toast.error('Erreur lors du renvoi');
    } finally {
      setResending(false);
    }
  };

  /* ── Success state ──────────────────────────────── */
  if (success) {
    const planLabel = PLANS_V2.find(p => p.id === selectedPlan)?.name ?? selectedPlan;
    return (
      <div style={{
        position: 'fixed', inset: 0, zIndex: 100, background: '#050508',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        animation: 'fade-in 0.3s ease',
      }}>
        <div style={{ maxWidth: 460, width: '100%', animation: 'fade-up 0.4s cubic-bezier(0.16,1,0.3,1)' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 16px rgba(124,58,237,0.4)' }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>D</span>
              </div>
              <span style={{ color: 'var(--text)', fontWeight: 700, fontSize: 16 }}>Dinar<span style={{ color: '#A855F7' }}>Studio</span></span>
            </Link>
          </div>

          {/* Icon */}
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
              <Mail style={{ width: 30, height: 30, color: '#A855F7' }} />
            </div>
          </div>

          <h2 style={{ textAlign: 'center', fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>
            Vérifiez votre email
          </h2>
          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-dim)', marginBottom: 28, lineHeight: 1.65 }}>
            Un lien de confirmation a été envoyé à{' '}
            <strong style={{ color: 'var(--text)' }}>{email}</strong>
          </p>

          {/* Pills */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '16px 18px', borderRadius: 12, background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.2)', marginBottom: 10 }}>
            <CheckCircle2 style={{ width: 18, height: 18, color: '#4ade80', flexShrink: 0, marginTop: 1 }} />
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text)' }}>Plan {planLabel} sélectionné</strong> — votre demande a bien été enregistrée.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '16px 18px', borderRadius: 12, background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 24 }}>
            <Mail style={{ width: 18, height: 18, color: '#A855F7', flexShrink: 0, marginTop: 1 }} />
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text)' }}>Un mail vous a été envoyé</strong> — nous vous contacterons le plus tôt possible pour exécuter le paiement en dinars algériens.
            </p>
          </div>

          {/* Resend */}
          <button
            onClick={handleResend} disabled={resending}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: '12px 20px', borderRadius: 10,
              background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)',
              color: 'var(--text-dim)', fontSize: 13, fontWeight: 600, cursor: 'pointer', marginBottom: 16,
            }}
          >
            {resending
              ? <Loader2 style={{ width: 14, height: 14, animation: 'spin 1s linear infinite' }} />
              : <RefreshCw style={{ width: 14, height: 14 }} />}
            {resending ? 'Envoi en cours...' : "Renvoyer l'email"}
          </button>

          <div style={{ textAlign: 'center' }}>
            <Link href="/login" style={{ fontSize: 13, color: '#A855F7', textDecoration: 'none', fontWeight: 500 }}>
              Retour à la connexion →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ── Signup form ────────────────────────────────── */
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, background: '#050508',
      display: 'flex', overflowY: 'auto',
    }}>

      {/* ── LEFT PANEL (desktop) ── */}
      <div
        className="hidden lg:flex"
        style={{ width: 400, flexShrink: 0, position: 'relative', flexDirection: 'column', justifyContent: 'space-between', padding: '44px 40px' }}
      >
        {/* Robot bg */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <img
            src="/showcase/Image robot futuriste.jpg" alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', opacity: 0.6 }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(5,5,8,0.1) 0%, rgba(5,5,8,0.88) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,8,0.5) 0%, transparent 25%, transparent 65%, rgba(5,5,8,0.9) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.18) 0%, transparent 65%)' }} />
        </div>

        {/* Logo */}
        <div style={{ position: 'relative' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', boxShadow: '0 0 16px rgba(124,58,237,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>D</span>
            </div>
            <span style={{ color: 'var(--text)', fontWeight: 700, fontSize: 16 }}>Dinar<span style={{ color: '#A855F7' }}>Studio</span></span>
          </Link>
        </div>

        {/* Tagline */}
        <div style={{ position: 'relative' }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
            Plateforme IA algérienne
          </p>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text)', lineHeight: 1.25, marginBottom: 14, letterSpacing: '-0.02em' }}>
            Crée des vidéos<br />
            <span style={{ background: 'linear-gradient(135deg,#A855F7,#7C3AED,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              professionnelles par IA
            </span>
          </h2>
          <p style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.7, marginBottom: 24 }}>
            Kling 3.0 · Veo 3 · Sora 2<br />
            Paiement en dinars algériens
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Résultats en moins de 2 minutes', 'Paiement 100% en DZD', 'Annulable à tout moment'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Check style={{ width: 10, height: 10, color: '#A855F7' }} />
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL (form) ── */}
      <div style={{
        flex: 1, overflowY: 'auto',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        padding: '44px 24px',
        borderLeft: '1px solid rgba(124,58,237,0.08)',
      }}>
        <div style={{ width: '100%', maxWidth: 500 }}>

          {/* Mobile logo */}
          <div className="lg:hidden" style={{ textAlign: 'center', marginBottom: 28 }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 13 }}>D</span>
              </div>
              <span style={{ color: 'var(--text)', fontWeight: 700, fontSize: 15 }}>Dinar<span style={{ color: '#A855F7' }}>Studio</span></span>
            </Link>
          </div>

          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 6, letterSpacing: '-0.02em' }}>
              Créer votre compte
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Déjà un compte ?{' '}
              <Link href="/login" style={{ color: '#A855F7', textDecoration: 'none', fontWeight: 600 }}>Se connecter</Link>
            </p>
          </div>

          <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Prénom + Nom */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={LABEL_STYLE}>Prénom</label>
                <input type="text" required value={prenom} onChange={e => setPrenom(e.target.value)} placeholder="Votre prénom" style={INPUT_STYLE} />
              </div>
              <div>
                <label style={LABEL_STYLE}>Nom</label>
                <input type="text" required value={nom} onChange={e => setNom(e.target.value)} placeholder="Votre nom" style={INPUT_STYLE} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={LABEL_STYLE}>Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="votre@email.com" style={INPUT_STYLE} />
            </div>

            {/* Mot de passe */}
            <div>
              <label style={LABEL_STYLE}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'} required value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Minimum 8 caractères" minLength={8}
                  style={{ ...INPUT_STYLE, paddingRight: 44 }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}>
                  {showPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                </button>
              </div>
              {/* Strength bar */}
              {password.length > 0 && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                    {[1, 2, 3].map(i => (
                      <div key={i} style={{ height: 3, flex: 1, borderRadius: 99, transition: 'background 0.2s', background: i <= strength.level ? strength.color : 'rgba(240,240,255,0.08)' }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 11, color: strength.color, fontWeight: 600 }}>{strength.label}</span>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div>
              <label style={LABEL_STYLE}>Confirmer le mot de passe</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'} required value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Répétez votre mot de passe"
                  style={{
                    ...INPUT_STYLE,
                    paddingRight: 44,
                    borderColor: !confirmPassword
                      ? 'rgba(124,58,237,0.18)'
                      : confirmPassword === password ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)',
                    background: !confirmPassword
                      ? 'rgba(124,58,237,0.06)'
                      : confirmPassword === password ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                  }}
                />
                {/* Eye toggle */}
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}>
                  {showConfirmPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                </button>
                {/* Match indicator */}
                {confirmPassword && (
                  <div style={{ position: 'absolute', right: 38, top: '50%', transform: 'translateY(-50%)' }}>
                    {confirmPassword === password
                      ? <Check style={{ width: 14, height: 14, color: '#22c55e' }} />
                      : <span style={{ fontSize: 13, color: '#ef4444', fontWeight: 700 }}>✗</span>}
                  </div>
                )}
              </div>
            </div>

            {/* Plan selection */}
            <div>
              <label style={{ ...LABEL_STYLE, marginBottom: 10 }}>Choisissez votre plan</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {PLANS_V2.map(plan => (
                  <button
                    key={plan.id} type="button" onClick={() => setSelectedPlan(plan.id)}
                    style={{
                      position: 'relative', padding: '12px 13px', borderRadius: 12,
                      textAlign: 'left', cursor: 'pointer',
                      background: selectedPlan === plan.id ? 'rgba(124,58,237,0.12)' : 'rgba(124,58,237,0.04)',
                      border: `1.5px solid ${selectedPlan === plan.id ? 'rgba(168,85,247,0.5)' : 'rgba(124,58,237,0.12)'}`,
                      transition: 'all 0.15s',
                    }}
                  >
                    {plan.popular && (
                      <div style={{ position: 'absolute', top: -10, left: 8 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 99, background: '#7C3AED', color: '#fff' }}>
                          <Star style={{ width: 8, height: 8 }} fill="currentColor" />
                          Populaire
                        </span>
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{plan.name}</span>
                      <div style={{
                        width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                        border: `2px solid ${selectedPlan === plan.id ? '#7C3AED' : 'var(--line-strong)'}`,
                        background: selectedPlan === plan.id ? '#7C3AED' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s',
                      }}>
                        {selectedPlan === plan.id && <Check style={{ width: 9, height: 9, color: '#fff' }} />}
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: selectedPlan === plan.id ? '#A855F7' : 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      {plan.price.toLocaleString('fr-DZ')}
                      <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-muted)', fontFamily: 'inherit' }}> DZD</span>
                    </p>
                    <p style={{ margin: '3px 0 0', fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{plan.credits.toLocaleString('fr-DZ')} crédits</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              className="shimmer-btn"
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '14px 20px', borderRadius: 12, border: 'none',
                color: '#fff', fontSize: 14, fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.6 : 1, marginTop: 4,
                boxShadow: '0 0 24px rgba(124,58,237,0.35)',
              }}
            >
              {loading
                ? <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />Création...</>
                : <><Zap style={{ width: 16, height: 16 }} fill="currentColor" />Créer mon compte<ArrowRight style={{ width: 15, height: 15 }} /></>}
            </button>

            <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(240,240,255,0.22)', margin: 0 }}>
              En créant un compte, vous acceptez nos{' '}
              <Link href="/legal/cgu" style={{ color: 'rgba(168,85,247,0.5)', textDecoration: 'none' }}>CGU</Link>
              {' '}et notre{' '}
              <Link href="/legal/confidentialite" style={{ color: 'rgba(168,85,247,0.5)', textDecoration: 'none' }}>Politique de confidentialité</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
