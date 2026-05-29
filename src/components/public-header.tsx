'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { useLanguage, type LangCode, type Translation } from '@/lib/i18n';

const LANGUAGES = [
  { code: 'fr' as LangCode, label: 'Français', img: 'https://flagcdn.com/w20/fr.png' },
  { code: 'ar' as LangCode, label: 'العربية',  img: 'https://flagcdn.com/w20/dz.png' },
  { code: 'en' as LangCode, label: 'English',  img: 'https://flagcdn.com/w20/gb.png' },
];

const AI_MODELS = [
  { emoji: '🎬', name: 'Kling 3.0',       badge: 'Premium', badgeColor: '#A855F7', desc: 'Qualité cinématique exceptionnelle'  },
  { emoji: '✨', name: 'Veo 3',            badge: 'Google',  badgeColor: '#4285F4', desc: 'Modèle vidéo de Google DeepMind'     },
  { emoji: '🌊', name: 'Seedance 1.5 Pro', badge: null,      badgeColor: null,      desc: 'Mouvement naturel et fluide'         },
  { emoji: '🚀', name: 'Sora 2',           badge: 'OpenAI',  badgeColor: '#10a37f', desc: 'Génération longue durée avancée'    },
  { emoji: '🎭', name: 'Wan 2.5',          badge: null,      badgeColor: null,      desc: 'Style artistique polyvalent'        },
  { emoji: '⚡', name: 'Grok Imagine',     badge: 'xAI',     badgeColor: '#e5e5e5', desc: 'Ultra-rapide et créatif'            },
];

const NAV_LEFT_CONFIG: Array<{ href: string; key: Translation }> = [
  { href: '/app/generate', key: 'nav_studio'  },
  { href: '/galerie',      key: 'nav_gallery' },
  { href: '/photo',        key: 'nav_photo'   },
  { href: '/tarifs',       key: 'nav_pricing' },
  { href: '/guides',       key: 'nav_guides'  },
];

export function PublicHeader() {
  const pathname                        = usePathname();
  const [modelsOpen,   setModelsOpen]   = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [mobileModels, setMobileModels] = useState(false);
  const [langOpen,     setLangOpen]     = useState(false);
  const dropdownRef                     = useRef<HTMLDivElement>(null);
  const langRef                         = useRef<HTMLDivElement>(null);
  const { lang: currentLang, setLang, t } = useLanguage();

  const applyLang = (code: LangCode) => {
    setLang(code);
    setLangOpen(false);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setModelsOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node))
        setLangOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isActive = (href: string) =>
    href === '/tarifs' ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {/* ── HEADER ─────────────────────────────────── */}
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: 'rgba(5,5,8,0.88)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(124,58,237,0.12)',
          boxShadow: '0 1px 0 rgba(124,58,237,0.06), 0 4px 24px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 8 }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0, marginRight: 16 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', boxShadow: '0 0 14px rgba(124,58,237,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 13 }}>D</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)', lineHeight: 1.2 }}>
                Dinar<span style={{ color: '#A855F7' }}>Studio</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
                <img src="https://flagcdn.com/w20/dz.png" alt="DZ" width={13} style={{ borderRadius: 1 }} />
                <span style={{ fontSize: 8, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em' }}>ALGÉRIE</span>
              </span>
            </div>
          </Link>

          {/* ── NAV DESKTOP ──────────────────────────── */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }} className="hidden md:flex">

            {/* Modèles dropdown */}
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                onMouseEnter={() => setModelsOpen(true)}
                onClick={() => setModelsOpen(v => !v)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  background: modelsOpen ? 'rgba(124,58,237,0.12)' : 'transparent',
                  color: modelsOpen ? 'var(--text)' : 'var(--text-dim)',
                  fontSize: 14, fontWeight: 500,
                }}
              >
                {t('nav_models')}
                <span style={{
                  fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 99,
                  background: 'rgba(124,58,237,0.2)', color: '#A855F7',
                  border: '1px solid rgba(124,58,237,0.35)',
                  animation: 'glow-pulse 2s ease-in-out infinite',
                }}>
                  BETA
                </span>
                <ChevronDown style={{ width: 13, height: 13, transition: 'transform 0.2s', transform: modelsOpen ? 'rotate(180deg)' : 'none' }} />
              </button>

              {/* Dropdown glassmorphism */}
              {modelsOpen && (
                <div
                  onMouseLeave={() => setModelsOpen(false)}
                  style={{
                    position: 'absolute', top: 'calc(100% + 6px)', left: 0,
                    width: 310, borderRadius: 14, padding: '6px',
                    background: 'rgba(10,6,20,0.97)',
                    backdropFilter: 'blur(24px)',
                    border: '1px solid rgba(124,58,237,0.2)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(124,58,237,0.04)',
                    animation: 'fade-up 0.15s cubic-bezier(0.16,1,0.3,1)',
                    zIndex: 100,
                  }}
                >
                  {AI_MODELS.map((model) => (
                    <Link
                      key={model.name}
                      href="/modeles"
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, textDecoration: 'none', transition: 'background 0.12s' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(124,58,237,0.1)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <span style={{ fontSize: 18, width: 26, textAlign: 'center', flexShrink: 0 }}>{model.emoji}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{model.name}</span>
                          {model.badge && model.badgeColor && (
                            <span style={{
                              fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 99,
                              background: `${model.badgeColor}22`, color: model.badgeColor,
                              border: `1px solid ${model.badgeColor}44`,
                            }}>
                              {model.badge}
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginTop: 1 }}>{model.desc}</span>
                      </div>
                    </Link>
                  ))}

                  <div style={{ borderTop: '1px solid rgba(124,58,237,0.1)', marginTop: 4, paddingTop: 4 }}>
                    <Link
                      href="/modeles"
                      style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 10px', borderRadius: 8, textDecoration: 'none', color: '#A855F7', fontSize: 12, fontWeight: 500 }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(124,58,237,0.08)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <ArrowRight style={{ width: 13, height: 13 }} />
                      {t('nav_all_models')}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Autres liens */}
            {NAV_LEFT_CONFIG.map(({ href, key }) => (
              <Link
                key={href}
                href={href}
                style={{
                  padding: '6px 12px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none',
                  color: isActive(href) ? 'var(--text)' : 'var(--text-dim)',
                  background: isActive(href) ? 'rgba(124,58,237,0.12)' : 'transparent',
                }}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* ── ACTIONS DROITE ──────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto', flexShrink: 0 }}>

            {/* ── Language selector (desktop) ── */}
            <div ref={langRef} className="hidden md:block" style={{ position: 'relative' }}>
              <button
                onClick={() => setLangOpen(v => !v)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '6px 10px', borderRadius: 8, border: '1px solid rgba(124,58,237,0.15)',
                  background: langOpen ? 'rgba(124,58,237,0.12)' : 'rgba(124,58,237,0.06)',
                  color: 'var(--text-dim)', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <img src={LANGUAGES.find(l => l.code === currentLang)?.img} alt={currentLang} width={18} style={{ borderRadius: 2, display: 'block' }} />
                <span>{currentLang.toUpperCase()}</span>
                <ChevronDown style={{ width: 11, height: 11, transition: 'transform 0.2s', transform: langOpen ? 'rotate(180deg)' : 'none', opacity: 0.6 }} />
              </button>

              {langOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 6px)', right: 0,
                  width: 160, borderRadius: 12, padding: '6px',
                  background: 'rgba(14,8,28,0.97)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  boxShadow: '0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,58,237,0.05)',
                  animation: 'fade-up 0.15s cubic-bezier(0.16,1,0.3,1)',
                  zIndex: 100,
                }}>
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => applyLang(lang.code)}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                        padding: '9px 10px', borderRadius: 8, border: 'none', cursor: 'pointer',
                        background: currentLang === lang.code ? 'rgba(124,58,237,0.15)' : 'transparent',
                        transition: 'background 0.12s',
                        textAlign: 'left',
                      }}
                      onMouseEnter={e => { if (currentLang !== lang.code) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(124,58,237,0.08)'; }}
                      onMouseLeave={e => { if (currentLang !== lang.code) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                    >
                      <img src={lang.img} alt={lang.code} width={20} style={{ borderRadius: 2, display: 'block', flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: currentLang === lang.code ? 600 : 400, color: currentLang === lang.code ? 'var(--text)' : 'var(--text-dim)', direction: 'ltr' }}>{lang.label}</span>
                      {currentLang === lang.code && (
                        <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#A855F7' }} />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/login" className="hidden md:block" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-dim)', textDecoration: 'none' }}>
              {t('nav_login')}
            </Link>
            <Link
              href="/signup"
              className="hidden md:inline-flex shimmer-btn"
              style={{ fontSize: 13, fontWeight: 600, color: '#fff', padding: '7px 16px', borderRadius: 8, textDecoration: 'none', boxShadow: '0 0 16px rgba(124,58,237,0.3)' }}
            >
              {t('nav_signup')}
            </Link>

            {/* Burger mobile */}
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="md:hidden"
              style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid rgba(124,58,237,0.15)', background: 'rgba(124,58,237,0.08)', color: '#f0f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              {mobileOpen ? <X style={{ width: 18, height: 18 }} /> : <Menu style={{ width: 18, height: 18 }} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE DRAWER ───────────────────────────── */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 49,
          background: 'rgba(5,5,8,0.98)',
          backdropFilter: 'blur(20px)',
          paddingTop: 80, paddingLeft: 20, paddingRight: 20,
          animation: 'fade-in 0.18s ease',
          overflowY: 'auto',
        }}>
          {/* Accordéon Modèles */}
          <button
            onClick={() => setMobileModels(v => !v)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 0', borderTop: 'none', borderLeft: 'none', borderRight: 'none',
              borderBottom: '1px solid rgba(124,58,237,0.1)',
              background: 'none', color: 'var(--text)', fontSize: 16, fontWeight: 500, cursor: 'pointer',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {t('nav_models')}
              <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 99, background: 'rgba(124,58,237,0.2)', color: '#A855F7', border: '1px solid rgba(124,58,237,0.3)' }}>
                BETA
              </span>
            </span>
            <ChevronDown style={{ width: 18, height: 18, transition: 'transform 0.2s', transform: mobileModels ? 'rotate(180deg)' : 'none' }} />
          </button>

          {mobileModels && (
            <div style={{ paddingLeft: 8, paddingBottom: 4 }}>
              {AI_MODELS.map(model => (
                <Link
                  key={model.name}
                  href="/modeles"
                  onClick={() => setMobileOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(124,58,237,0.06)', textDecoration: 'none' }}
                >
                  <span style={{ fontSize: 18 }}>{model.emoji}</span>
                  <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-dim)' }}>{model.name}</span>
                  {model.badge && model.badgeColor && (
                    <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 99, background: `${model.badgeColor}22`, color: model.badgeColor }}>
                      {model.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}

          {/* Autres liens mobile */}
          {[...NAV_LEFT_CONFIG, { href: '/login', key: 'nav_login' as Translation }].map(({ href, key }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              style={{ display: 'block', padding: '14px 0', borderBottom: '1px solid rgba(124,58,237,0.08)', fontSize: 16, fontWeight: 500, color: 'var(--text-dim)', textDecoration: 'none' }}
            >
              {t(key)}
            </Link>
          ))}

          {/* Language selector mobile */}
          <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(124,58,237,0.08)' }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>Langue</p>
            <div style={{ display: 'flex', gap: 8 }}>
              {LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => { applyLang(lang.code); setMobileOpen(false); }}
                  style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                    padding: '10px 8px', borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: currentLang === lang.code ? 'rgba(124,58,237,0.15)' : 'rgba(124,58,237,0.05)',
                    borderWidth: 1, borderStyle: 'solid',
                    borderColor: currentLang === lang.code ? 'rgba(168,85,247,0.4)' : 'rgba(124,58,237,0.1)',
                  }}
                >
                  <img src={lang.img} alt={lang.code} width={22} style={{ borderRadius: 2, display: 'block' }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: currentLang === lang.code ? '#A855F7' : 'var(--text-muted)' }}>{lang.code.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/signup"
            onClick={() => setMobileOpen(false)}
            className="shimmer-btn"
            style={{ display: 'block', marginTop: 20, padding: '14px', borderRadius: 12, textAlign: 'center', color: '#fff', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}
          >
            {t('hero_cta_primary')}
          </Link>
        </div>
      )}
    </>
  );
}
