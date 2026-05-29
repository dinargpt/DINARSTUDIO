'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2, Lock, Eye, EyeOff, Zap, Check } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

function getStrength(pw: string) {
  if (pw.length < 8)         return { level: 0, label: 'Trop court',  color: '#6b7280' };
  const score = (/[A-Z]/.test(pw) ? 1 : 0) + (/[0-9]/.test(pw) ? 1 : 0) + (/[^A-Za-z0-9]/.test(pw) ? 1 : 0);
  if (score === 0) return { level: 1, label: 'Faible',  color: '#ef4444' };
  if (score === 1) return { level: 2, label: 'Moyen',   color: '#f59e0b' };
  return              { level: 3, label: 'Fort',    color: '#22c55e' };
}

const INPUT_STYLE: React.CSSProperties = {
  width: '100%', padding: '12px 44px 12px 42px', borderRadius: 11,
  background: 'rgba(124,58,237,0.06)',
  border: '1px solid rgba(124,58,237,0.18)',
  color: '#f0f0ff', fontSize: 14, outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s, background 0.15s',
};

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password,        setPassword]        = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword,    setShowPassword]    = useState(false);
  const [loading,         setLoading]         = useState(false);

  const strength = getStrength(password);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) { toast.error('Les mots de passe ne correspondent pas'); return; }
    if (password.length < 8)          { toast.error('Minimum 8 caractères'); return; }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) { toast.error(error.message); return; }
      toast.success('Mot de passe modifié avec succès !');
      router.push('/app/generate');
    } catch {
      toast.error('Erreur lors de la modification');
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

        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 6 }}>
            Nouveau mot de passe
          </h1>
          <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.4)' }}>
            Choisissez un mot de passe sécurisé
          </p>
        </div>

        <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* New password */}
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'rgba(240,240,255,0.4)', marginBottom: 7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Nouveau mot de passe
            </label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(168,85,247,0.4)', pointerEvents: 'none' }} />
              <input
                type={showPassword ? 'text' : 'password'} required value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Minimum 8 caractères" minLength={8}
                style={INPUT_STYLE}
                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.5)'; e.currentTarget.style.background = 'rgba(124,58,237,0.1)'; }}
                onBlur={e =>  { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.18)'; e.currentTarget.style.background = 'rgba(124,58,237,0.06)'; }}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(240,240,255,0.3)', cursor: 'pointer', padding: 0, display: 'flex' }}>
                {showPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
              </button>
            </div>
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
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'rgba(240,240,255,0.4)', marginBottom: 7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Confirmer le mot de passe
            </label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(168,85,247,0.4)', pointerEvents: 'none' }} />
              <input
                type={showPassword ? 'text' : 'password'} required value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Répétez votre mot de passe"
                style={{
                  ...INPUT_STYLE,
                  borderColor: !confirmPassword ? 'rgba(124,58,237,0.18)'
                    : confirmPassword === password ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)',
                  background: !confirmPassword ? 'rgba(124,58,237,0.06)'
                    : confirmPassword === password ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                }}
                onFocus={e => { if (!confirmPassword) { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.5)'; e.currentTarget.style.background = 'rgba(124,58,237,0.1)'; } }}
                onBlur={e =>  { if (!confirmPassword) { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.18)'; e.currentTarget.style.background = 'rgba(124,58,237,0.06)'; } }}
              />
              {confirmPassword && (
                <div style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)' }}>
                  {confirmPassword === password
                    ? <Check style={{ width: 14, height: 14, color: '#22c55e' }} />
                    : <span style={{ fontSize: 13, color: '#ef4444', fontWeight: 700 }}>✗</span>}
                </div>
              )}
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
              ? <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />Modification...</>
              : <><Zap style={{ width: 16, height: 16 }} fill="currentColor" />Changer le mot de passe</>
            }
          </button>
        </form>
      </div>
    </div>
  );
}
