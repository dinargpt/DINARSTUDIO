'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Play, X, Copy, Check, Zap } from 'lucide-react';

const VIDEOS = [
  {
    src:         '/showcase/pub-luxe.mp4.mp4',
    title:       'Publicité Luxe',
    category:    'pub',
    aspectRatio: '9/16',
    prompt:      'Produit cosmétique de luxe sur fond satin noir, reflets dorés, éclairage studio cinématique, élégant et premium',
  },
  {
    src:         '/showcase/Marge%20Dark.mp4.mp4',
    title:       'Style Dark',
    category:    'lifestyle',
    aspectRatio: '9/16',
    prompt:      'Personnage mystérieux dans un couloir sombre, lumières néon violettes, ambiance cinématique et envoûtante',
  },
  {
    src:         '/showcase/anime-manga.mp4.mp4',
    title:       'Anime Manga',
    category:    'anime',
    aspectRatio: '9/16',
    prompt:      'Personnage anime style manga avec cheveux colorés, effets visuels dynamiques, animation japonaise détaillée',
  },
  {
    src:         '/showcase/Dance-cat.mp4.mp4',
    title:       'Dance & Fun',
    category:    'fun',
    aspectRatio: '9/16',
    prompt:      'Chat animé qui danse avec des mouvements fluides et expressifs, style cartoon coloré, ambiance festive',
  },
  {
    src:         '/showcase/voyage-Interstellar.mp4.mp4',
    title:       'Voyage Interstellaire',
    category:    'voyage',
    aspectRatio: '9/16',
    prompt:      'Vaisseau spatial traversant une nébuleuse colorée, voyage interstellaire épique façon Interstellar, cinématique',
  },
  {
    src:         '/showcase/space%20Astraunote%20bigbang.mp4.mp4',
    title:       'Big Bang Spatial',
    category:    'concept',
    aspectRatio: '9/16',
    prompt:      "Explosion cosmique du Big Bang, particules lumineuses multicolores, naissance de l'univers, visuel scientifique",
  },
  {
    src:         '/showcase/Black%20pantheres.mp4.mp4',
    title:       'Cinéma Épique',
    category:    'cinéma',
    aspectRatio: '9/16',
    prompt:      'Panthère noire puissante au ralenti dans une jungle sombre, éclairage dramatique, style hollywoodien cinématique',
  },
];

const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
  pub:       { bg: 'rgba(251,191,36,0.18)',  color: '#fbbf24' },
  lifestyle: { bg: 'rgba(168,85,247,0.18)',  color: '#c084fc' },
  anime:     { bg: 'rgba(244,114,182,0.18)', color: '#f472b6' },
  fun:       { bg: 'rgba(34,197,94,0.18)',   color: '#4ade80' },
  voyage:    { bg: 'rgba(6,182,212,0.18)',   color: '#22d3ee' },
  concept:   { bg: 'rgba(99,102,241,0.18)',  color: '#818cf8' },
  cinéma:    { bg: 'rgba(239,68,68,0.18)',   color: '#f87171' },
};

/* ── Lazy video card ──────────────────────────────────── */
function VideoCard({
  video,
  onOpen,
  delay = 0,
}: {
  video: typeof VIDEOS[0];
  onOpen: () => void;
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef     = useRef<HTMLVideoElement>(null);
  const [loaded,   setLoaded]   = useState(false);
  const [visible,  setVisible]  = useState(false);
  const [hovered,  setHovered]  = useState(false);

  /* IntersectionObserver — lazy load */
  useEffect(() => {
    const el  = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Play on hover */
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !loaded) return;
    if (hovered) vid.play().catch(() => {});
  }, [hovered, loaded]);

  const catStyle = CATEGORY_COLORS[video.category] ?? { bg: 'rgba(124,58,237,0.18)', color: '#A855F7' };

  return (
    <div
      ref={containerRef}
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        aspectRatio: video.aspectRatio,
        borderRadius: 20,
        overflow: 'hidden',
        cursor: 'pointer',
        border: hovered ? '1px solid rgba(168,85,247,0.4)' : '1px solid rgba(124,58,237,0.12)',
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.2s, box-shadow 0.2s',
        boxShadow: hovered
          ? '0 0 30px rgba(168,85,247,0.4), 0 20px 60px rgba(0,0,0,0.6)'
          : '0 4px 24px rgba(0,0,0,0.4)',
        background: '#0e0e14',
        animationDelay: `${delay}ms`,
      }}
    >
      {/* Video — only src after intersection */}
      {visible && (
        <video
          ref={videoRef}
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          onLoadedData={() => setLoaded(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      )}

      {/* Skeleton */}
      {!loaded && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(160deg, rgba(124,58,237,0.07) 0%, #0e0e14 100%)',
          animation: 'glow-pulse 2s ease-in-out infinite',
        }} />
      )}

      {/* Persistent gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(5,5,8,0.92) 0%, rgba(5,5,8,0.3) 40%, transparent 70%)',
        transition: 'opacity 0.2s',
      }} />

      {/* Hover overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: hovered ? 'blur(4px)' : 'none',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.25s',
      }} />

      {/* Play icon */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'scale(1)' : 'scale(0.7)',
        transition: 'opacity 0.25s, transform 0.25s cubic-bezier(0.16,1,0.3,1)',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'rgba(124,58,237,0.9)',
          backdropFilter: 'blur(8px)',
          border: '1.5px solid rgba(168,85,247,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 32px rgba(124,58,237,0.6)',
        }}>
          <Play style={{ width: 20, height: 20, color: '#fff', marginLeft: 3 }} fill="#fff" />
        </div>
      </div>

      {/* Bottom labels */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 16px' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center',
          fontSize: 10, fontWeight: 700,
          padding: '3px 10px', borderRadius: 99, marginBottom: 7,
          background: catStyle.bg,
          color: catStyle.color,
          border: `1px solid ${catStyle.color}33`,
          textTransform: 'uppercase', letterSpacing: '0.09em',
        }}>
          {video.category}
        </span>
        <p style={{ fontSize: 18, fontWeight: 600, color: '#f0f0ff', margin: 0, lineHeight: 1.2, textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
          {video.title}
        </p>
      </div>
    </div>
  );
}

/* ── Modal ───────────────────────────────────────────── */
function VideoModal({
  video,
  onClose,
}: {
  video: typeof VIDEOS[0];
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const catStyle = CATEGORY_COLORS[video.category] ?? { bg: 'rgba(124,58,237,0.18)', color: '#A855F7' };

  const copyPrompt = useCallback(async () => {
    await navigator.clipboard.writeText(video.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [video.prompt]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.88)',
        backdropFilter: 'blur(16px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
        animation: 'fade-in 0.18s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 400,
          borderRadius: 24,
          background: 'rgba(10,8,20,0.98)',
          border: '1px solid rgba(124,58,237,0.25)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(124,58,237,0.06)',
          overflow: 'hidden',
          animation: 'fade-up 0.22s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Video */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: video.aspectRatio, maxHeight: 400, background: '#000', overflow: 'hidden' }}>
          <video
            src={video.src}
            autoPlay muted loop playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <button onClick={onClose} style={{
            position: 'absolute', top: 12, right: 12,
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(5,5,8,0.8)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: '#f0f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <X style={{ width: 14, height: 14 }} />
          </button>
          <div style={{ position: 'absolute', top: 12, left: 12 }}>
            <span style={{
              fontSize: 10, fontWeight: 700, padding: '2px 9px', borderRadius: 99,
              background: catStyle.bg, color: catStyle.color,
              border: `1px solid ${catStyle.color}44`,
              textTransform: 'uppercase', letterSpacing: '0.08em',
              backdropFilter: 'blur(8px)',
            }}>
              {video.category}
            </span>
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: '20px 22px 24px' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f0f0ff', marginBottom: 12 }}>
            {video.title}
          </h3>
          <div style={{
            background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.14)',
            borderRadius: 10, padding: '10px 14px', marginBottom: 16,
          }}>
            <p style={{ fontSize: 10, color: 'rgba(240,240,255,0.35)', marginBottom: 6, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Prompt utilisé
            </p>
            <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.7)', lineHeight: 1.65, margin: 0, fontStyle: 'italic' }}>
              &ldquo;{video.prompt}&rdquo;
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={copyPrompt} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              flex: 1, padding: '10px 14px', borderRadius: 10,
              background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.18)',
              color: 'rgba(240,240,255,0.6)', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', justifyContent: 'center', transition: 'all 0.15s',
            }}>
              {copied ? <Check style={{ width: 13, height: 13, color: '#4ade80' }} /> : <Copy style={{ width: 13, height: 13 }} />}
              {copied ? 'Copié !' : 'Copier'}
            </button>
            <Link href="/signup" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              flex: 1, padding: '10px 14px', borderRadius: 10,
              background: 'linear-gradient(135deg,#7C3AED,#A855F7)',
              border: '1px solid rgba(168,85,247,0.4)',
              color: '#fff', fontSize: 12, fontWeight: 700,
              cursor: 'pointer', justifyContent: 'center',
              textDecoration: 'none', boxShadow: '0 0 20px rgba(124,58,237,0.3)',
            }}>
              <Zap style={{ width: 13, height: 13 }} fill="currentColor" />
              Utiliser ce prompt
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ──────────────────────────────────────── */
export function ShowcaseGrid() {
  const [activeVideo, setActiveVideo] = useState<typeof VIDEOS[0] | null>(null);

  return (
    <>
      <style>{`
        .showcase-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          width: 100%;
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .showcase-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
        }
        @media (max-width: 767px) {
          .showcase-grid { grid-template-columns: 1fr; gap: 16px; }
          .showcase-grid > * { max-width: 90vw; margin: 0 auto; width: 90vw; }
        }
      `}</style>

      <div className="showcase-grid">
        {VIDEOS.map((video, i) => (
          <VideoCard
            key={video.src}
            video={video}
            onOpen={() => setActiveVideo(video)}
            delay={i * 60}
          />
        ))}
      </div>

      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  );
}
