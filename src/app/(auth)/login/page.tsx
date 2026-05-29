'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Eye, EyeOff, Loader2, Mail, Lock, Zap, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const INPUT_STYLE: React.CSSProperties = {
  width: '100%', padding: '12px 14px 12px 42px', borderRadius: 11,
  background: 'rgba(124,58,237,0.06)',
  border: '1px solid rgba(124,58,237,0.18)',
  color: '#f0f0ff', fontSize: 14, outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s, background 0.15s',
};

export default function LoginPage() {
  const router = useRouter();
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading,      setLoading]      = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast.error(
          error.message.includes('Invalid login credentials') ? 'Email ou mot de passe incorrect'
          : error.message.includes('Email not confirmed')     ? 'Confirmez votre email avant de vous connecter'
          : error.message
        );
        return;
      }
      toast.success('Connexion réussie !');
      router.push('/app/generate');
      router.refresh();
    } catch {
      toast.error('Erreur lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#050508', display: 'flex', overflow: 'hidden' }}>

      {/* ── LEFT PANEL ── */}
      <div className="hidden lg:flex" style={{ width: 420, flexShrink: 0, position: 'relative', flexDirection: 'column', justifyContent: 'space-between', padding: '44px 40px' }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <img src="/showcase/Image robot futuriste.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', opacity: 0.55 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(5,5,8,0.05) 0%, rgba(5,5,8,0.9) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,8,0.5) 0%, transparent 25%, transparent 65%, rgba(5,5,8,0.95) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.2) 0%, transparent 65%)' }} />
        </div>

        {/* Logo */}
        <Link href="/" style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', boxShadow: '0 0 16px rgba(124,58,237,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>D</span>
          </div>
          <span style={{ color: '#f0f0ff', fontWeight: 700, fontSize: 16 }}>Dinar<span style={{ color: '#A855F7' }}>Studio</span></span>
        </Link>

        {/* Tagline */}
        <div style={{ position: 'relative' }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
            Plateforme IA algérienne
          </p>
          <h2 style={{ fontSize: 26, fontWeight: 700, color: '#f0f0ff', lineHeight: 1.25, marginBottom: 14, letterSpacing: '-0.025em' }}>
            Créez des vidéos<br />
            <span style={{ background: 'linear-gradient(135deg,#A855F7,#E879F9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              professionnelles
            </span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              'Kling v1.6 · Flux Dev · Flux Pro',
              'Paiement 100% en DZD',
              'Résultats en moins de 2 minutes',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#A855F7', flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'rgba(240,240,255,0.55)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '44px 24px', borderLeft: '1px solid rgba(124,58,237,0.08)', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>

          {/* Mobile logo */}
          <div className="lg:hidden" style={{ textAlign: 'center', marginBottom: 32 }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>D</span>
              </div>
              <span style={{ color: '#f0f0ff', fontWeight: 700, fontSize: 16 }}>Dinar<span style={{ color: '#A855F7' }}>Studio</span></span>
            </Link>
          </div>

          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 6 }}>
              Connexion
            </h1>
            <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.4)' }}>
              Pas encore de compte ?{' '}
              <Link href="/signup" style={{ color: '#A855F7', textDecoration: 'none', fontWeight: 600 }}>
                Créer un compte
              </Link>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Email */}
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

            {/* Password */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(240,240,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Mot de passe
                </label>
                <Link href="/forgot-password" style={{ fontSize: 12, color: '#A855F7', textDecoration: 'none', fontWeight: 500 }}>
                  Oublié ?
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(168,85,247,0.4)', pointerEvents: 'none' }} />
                <input
                  type={showPassword ? 'text' : 'password'} required value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Votre mot de passe"
                  style={{ ...INPUT_STYLE, paddingRight: 44 }}
                  onFocus={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.5)'; e.currentTarget.style.background = 'rgba(124,58,237,0.1)'; }}
                  onBlur={e =>  { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.18)'; e.currentTarget.style.background = 'rgba(124,58,237,0.06)'; }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(240,240,255,0.3)', cursor: 'pointer', padding: 0, display: 'flex' }}>
                  {showPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                </button>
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
                opacity: loading ? 0.6 : 1,
                boxShadow: '0 0 24px rgba(124,58,237,0.35)',
                marginTop: 4,
              }}
            >
              {loading
                ? <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />Connexion...</>
                : <><Zap style={{ width: 16, height: 16 }} fill="currentColor" />Se connecter<ArrowRight style={{ width: 15, height: 15 }} /></>
              }
            </button>
          </form>

          {/* Footer */}
          <p style={{ textAlign: 'center', fontSize: 11, color: 'rgba(240,240,255,0.18)', marginTop: 24 }}>
            En vous connectant, vous acceptez nos{' '}
            <Link href="/legal/cgu" style={{ color: 'rgba(168,85,247,0.45)', textDecoration: 'none' }}>CGU</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
