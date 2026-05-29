'use client';

import { useState, useRef, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AppHeader } from '@/components/app-header';
import { createClient } from '@/lib/supabase/client';
import {
  Sparkles, Zap, Clock, Monitor, Smartphone, Square,
  Loader2, Film, Wand2, Play, Pause,
  Download, SlidersHorizontal, X, RefreshCw,
  Share2, Package, Type, RotateCcw, ZoomIn, Feather,
  CheckCircle2, XCircle, ChevronRight, ChevronLeft,
  ImageIcon, Minus, Plus,
} from 'lucide-react';
import { STYLES, DURATIONS, QUALITIES, FORMATS } from '@/lib/constants';
import { getCreditCostVideo, PLANS_V2, PHOTO_COSTS, IMAGE_TO_IMAGE_COSTS } from '@/config/credit-costs';
import { ImageUpload } from '@/components/image-upload';
import toast from 'react-hot-toast';
import type { Generation } from '@/types';

/* ── Motion types ──────────────────────────────────────────────────────────── */
type MotionId = '360' | 'zoom' | 'float';

const MOTION_PROMPTS: Record<MotionId, string> = {
  '360':   'smooth 360-degree product rotation showcase, professional studio lighting, clean minimal background, commercial quality, cinematic',
  'zoom':  'cinematic product zoom showcase, close-up detail reveal, sharp focus, studio lighting, luxury advertisement style',
  'float': 'product floating and levitating smoothly, soft atmospheric lighting, minimal background, high-end brand commercial style',
};

const MOTION_OPTIONS: Array<{ id: MotionId; label: string; desc: string; icon: React.ElementType }> = [
  { id: '360',   label: 'Rotation 360°', desc: 'Vue complète',    icon: RotateCcw },
  { id: 'zoom',  label: 'Zoom Cinéma',   desc: 'Détails révélés', icon: ZoomIn    },
  { id: 'float', label: 'Lévitation',    desc: 'Élégance fluide', icon: Feather   },
];

const SUGGEST_PROMPTS = [
  'Lion blanc · forêt brumeuse au lever du soleil',
  'Vue aérienne · cyberville néon la nuit',
  'Parfum · marbre rose et lumière dorée',
  'Vague au ralenti · océan bleu profond',
];

const FREE_EDIT_CHIPS = [
  'Plus lumineux',
  'Détails nets',
  'Couleurs vives',
  'Contraste fort',
  'Fond épuré',
  'Style cinéma',
];

const IMAGE_SUGGEST_PROMPTS = [
  'Portrait cinématique · lumière dorée · bokeh',
  'Architecture moderne · verre et acier · ciel azuré',
  'Nourriture gastronomique · fond sombre · macro',
  'Lion majestueux · détails ultra-réalistes · 8K',
];

const IMAGE_FORMATS = [
  { value: '1:1',  label: '1:1',  icon: Square,     desc: 'Carré' },
  { value: '16:9', label: '16:9', icon: Monitor,     desc: 'Paysage' },
  { value: '9:16', label: '9:16', icon: Smartphone,  desc: 'Portrait' },
  { value: '4:3',  label: '4:3',  icon: Monitor,     desc: 'Standard' },
] as const;

interface ImgResult {
  urls: string[];
  ids: string[];   // image_generation record IDs (for free edit tracking)
  prompt: string;
  format: string;
  quality: string;
}

/* ── Design tokens ─────────────────────────────────────────────────────────── */
const BD = '1px solid var(--line-strong)';
const BC = '1px solid var(--line)';

const pillOn: React.CSSProperties = {
  background: 'linear-gradient(135deg, rgba(168,85,247,0.32), rgba(232,121,249,0.18))',
  border: '1px solid rgba(168,85,247,0.75)',
  color: '#ede9fe',
  boxShadow: '0 0 20px rgba(168,85,247,0.30), inset 0 1px 0 rgba(255,255,255,0.06)',
};
const pillOff: React.CSSProperties = {
  background: 'var(--bg-card)',
  border: '1px solid var(--line)',
  color: 'var(--text-muted)',
};

/* ── CtrlCard ──────────────────────────────────────────────────────────────── */
function CtrlCard({ title, icon: Icon, accent = false, children }: {
  title: string; icon: React.ElementType; accent?: boolean; children: React.ReactNode;
}) {
  return (
    <div style={{ borderRadius: 14, overflow: 'hidden', border: accent ? '1px solid rgba(168,85,247,0.32)' : BC, background: accent ? 'rgba(168,85,247,0.06)' : 'var(--bg-card)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 14px', borderBottom: accent ? '1px solid rgba(168,85,247,0.20)' : BC, background: accent ? 'rgba(168,85,247,0.10)' : 'rgba(255,255,255,0.025)' }}>
        <div style={{ width: 20, height: 20, borderRadius: 6, background: 'rgba(168,85,247,0.18)', border: '1px solid rgba(168,85,247,0.32)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon style={{ width: 11, height: 11, color: '#E879F9' }} />
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, color: accent ? 'var(--text-dim)' : 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' as const }}>
          {title}
        </span>
      </div>
      <div style={{ padding: '12px 14px' }}>{children}</div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   STUDIO INNER
════════════════════════════════════════════════════════════════════════════ */
function StudioInner() {
  const searchParams = useSearchParams();

  type TabId = 'ttv' | 'product' | 'tti' | 'i2i';
  const [activeTab,        setActiveTab]        = useState<TabId>('ttv');
  const [prompt,           setPrompt]           = useState('');
  const [style,            setStyle]            = useState('');
  const [duration,         setDuration]         = useState<5|10|15|20>(5);
  const [quality,          setQuality]          = useState<'standard'|'pro'>('standard');
  const [format,           setFormat]           = useState<'9:16'|'16:9'|'1:1'>('9:16');
  const [loading,          setLoading]          = useState(false);
  const [controlsOpen,     setControlsOpen]     = useState(false);
  const [historyCollapsed, setHistoryCollapsed] = useState(false);
  const [history,          setHistory]          = useState<Generation[]>([]);
  const [current,          setCurrent]          = useState<Generation | null>(null);
  const [videoPlaying,     setVideoPlaying]     = useState(true);
  const textareaRef                             = useRef<HTMLTextAreaElement>(null);
  const productContextRef                       = useRef<HTMLTextAreaElement>(null);
  const videoRef                                = useRef<HTMLVideoElement>(null);
  const [imageUrl,         setImageUrl]         = useState('');
  const [motionType,       setMotionType]       = useState<MotionId>('360');
  const [productContext,   setProductContext]   = useState('');
  const [creditBalance,    setCreditBalance]    = useState<number | null>(null);
  const [planCredits,      setPlanCredits]      = useState(0);
  const [promptFocused,    setPromptFocused]    = useState(false);

  /* ── Image generation state ────────────────────────────────────────────── */
  const [imagePrompt,   setImagePrompt]   = useState('');
  const [imageQuality,  setImageQuality]  = useState<'standard'|'pro'>('standard');
  const [imageFormat,   setImageFormat]   = useState<'1:1'|'16:9'|'9:16'|'4:3'>('1:1');
  const [imageCount,    setImageCount]    = useState(1);
  const [imageLoading,  setImageLoading]  = useState(false);
  const [imgResult,     setImgResult]     = useState<ImgResult | null>(null);
  const [selectedImg,   setSelectedImg]   = useState<string | null>(null);
  const [imgFocused,    setImgFocused]    = useState(false);
  const imagePromptRef                    = useRef<HTMLTextAreaElement>(null);

  /* ── Image-to-Image state ──────────────────────────────────────────────── */
  const [i2iImageUrl,  setI2iImageUrl]  = useState('');
  const [i2iPrompt,    setI2iPrompt]    = useState('');
  const [i2iQuality,   setI2iQuality]   = useState<'standard'|'pro'>('standard');
  const [i2iFormat,    setI2iFormat]    = useState<'1:1'|'16:9'|'9:16'|'4:3'>('1:1');
  const [i2iCount,     setI2iCount]     = useState(1);
  const [i2iStrength,  setI2iStrength]  = useState(0.75);
  const [i2iLoading,   setI2iLoading]   = useState(false);
  const [i2iResult,    setI2iResult]    = useState<ImgResult | null>(null);
  const [selectedI2i,  setSelectedI2i]  = useState<string | null>(null);
  const [i2iFocused,   setI2iFocused]   = useState(false);
  const i2iPromptRef                    = useRef<HTMLTextAreaElement>(null);

  /* ── Free edit state ───────────────────────────────────────────────────── */
  const [freeEditChips,    setFreeEditChips]    = useState<string[]>([]);
  const [freeEditComment,  setFreeEditComment]  = useState('');
  const [freeEditLoading,  setFreeEditLoading]  = useState(false);
  const [freeEditUsedIds,  setFreeEditUsedIds]  = useState<Set<string>>(new Set());

  useEffect(() => {
    if (searchParams.get('mode') === 'product') setActiveTab('product');
  }, [searchParams]);

  const creditCost   = getCreditCostVideo(quality, duration, !!imageUrl || activeTab === 'product');
  const insufficient = creditBalance !== null && creditBalance < creditCost;

  const imageCreditCost   = (imageQuality === 'pro' ? PHOTO_COSTS['flux-pro'] : PHOTO_COSTS['flux-dev']) * imageCount;
  const imageInsufficient = creditBalance !== null && creditBalance < imageCreditCost;
  const canGenerateImage  = !!imagePrompt.trim() && !imageLoading && !imageInsufficient;

  const i2iCreditCost   = (i2iQuality === 'pro' ? IMAGE_TO_IMAGE_COSTS['flux-pro'] : IMAGE_TO_IMAGE_COSTS['flux-dev']) * i2iCount;
  const i2iInsufficient = creditBalance !== null && creditBalance < i2iCreditCost;
  const canGenerateI2i  = !!i2iImageUrl && !!i2iPrompt.trim() && !i2iLoading && !i2iInsufficient;

  /* ── Fetching ──────────────────────────────────────────────────────────── */
  const fetchGenerations = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from('generations').select('*').eq('user_id', user.id)
      .order('created_at', { ascending: false }).limit(30);
    if (data) setHistory(data as Generation[]);
  }, []);

  const fetchBalance = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const [{ data: creditData }, { data: subData }] = await Promise.all([
      supabase.from('credits').select('amount').eq('user_id', user.id),
      supabase.from('subscriptions').select('plan').eq('user_id', user.id)
        .eq('status', 'active').order('created_at', { ascending: false }).limit(1),
    ]);
    if (creditData)
      setCreditBalance(Math.max(0, (creditData as { amount: number }[]).reduce((s, r) => s + r.amount, 0)));
    if (subData?.[0]) {
      const plan = PLANS_V2.find(p => p.id === (subData[0] as { plan: string }).plan);
      if (plan) setPlanCredits(plan.credits);
    }
  }, []);

  useEffect(() => { fetchBalance(); }, [fetchBalance]);

  useEffect(() => {
    fetchGenerations();
    const supabase = createClient();
    const channel = supabase
      .channel('studio-realtime')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'generations' }, payload => {
        const updated = payload.new as Generation;
        setHistory(prev => prev.map(g => g.id === updated.id ? updated : g));
        setCurrent(prev => {
          if (!prev || prev.id !== updated.id) return prev;
          if (updated.status === 'completed' && prev.status !== 'completed')
            toast.success('🎬 Vidéo prête !');
          else if (updated.status === 'failed' && prev.status !== 'failed') {
            toast.error('Échec de la génération. Crédits remboursés.');
            fetchBalance();
          }
          return updated;
        });
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [fetchGenerations, fetchBalance]);

  /* ── Polling — toutes les 3s quand une génération est en cours ────────── */
  useEffect(() => {
    if (!current || current.status === 'completed' || current.status === 'failed') return;

    const poll = async () => {
      try {
        const res = await fetch('/api/check-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ generation_id: current.id }),
        });
        if (!res.ok) return;
        const { generation: updated } = await res.json();
        if (!updated) return;
        if (updated.status !== current.status || updated.video_url !== current.video_url) {
          setCurrent(updated);
          setHistory(prev => prev.map(g => g.id === updated.id ? updated : g));
          if (updated.status === 'completed') {
            toast.success('🎬 Vidéo prête !');
            fetchBalance();
          } else if (updated.status === 'failed') {
            toast.error('Échec de la génération.');
            fetchBalance();
          }
        }
      } catch { /* silencieux */ }
    };

    const interval = setInterval(poll, 3000);
    return () => clearInterval(interval);
  }, [current, fetchBalance]);

  /* ── Generate ──────────────────────────────────────────────────────────── */
  const handleGenerate = async () => {
    let finalPrompt = '';
    if (activeTab === 'product') {
      if (!imageUrl) { toast.error('Uploadez une image produit'); return; }
      finalPrompt = MOTION_PROMPTS[motionType];
      if (productContext.trim()) finalPrompt += `. ${productContext.trim()}`;
    } else {
      if (!prompt.trim())            { toast.error('Décrivez votre vidéo'); return; }
      if (prompt.trim().length < 10) { toast.error('Minimum 10 caractères'); return; }
      finalPrompt = prompt.trim();
    }
    if (insufficient) { toast.error('Crédits insuffisants'); return; }
    setLoading(true);
    try {
      const res  = await fetch('/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt, style: style || undefined, duration, format, quality, image_url: imageUrl || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');
      toast.success('Génération démarrée !');
      if (data.generation) { setHistory(prev => [data.generation, ...prev]); setCurrent(data.generation); }
      if (activeTab === 'ttv') setPrompt('');
      fetchBalance();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur');
    } finally { setLoading(false); }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerate();
  };

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim())            { toast.error('Décrivez votre image'); return; }
    if (imagePrompt.trim().length < 5)  { toast.error('Minimum 5 caractères'); return; }
    if (imageInsufficient)              { toast.error('Crédits insuffisants'); return; }
    setImageLoading(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: imagePrompt.trim(), quality: imageQuality, format: imageFormat, count: imageCount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');
      const result: ImgResult = { urls: data.images, ids: data.image_ids || [], prompt: imagePrompt.trim(), format: imageFormat, quality: imageQuality };
      setImgResult(result);
      setSelectedImg(data.images[0] || null);
      toast.success(`${data.images.length} image${data.images.length > 1 ? 's' : ''} générée${data.images.length > 1 ? 's' : ''} !`);
      fetchBalance();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setImageLoading(false);
    }
  };

  const handleImageKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerateImage();
  };

  const handleGenerateI2i = async () => {
    if (!i2iImageUrl)                   { toast.error('Uploadez une image source'); return; }
    if (!i2iPrompt.trim())              { toast.error('Décrivez la transformation'); return; }
    if (i2iPrompt.trim().length < 5)    { toast.error('Minimum 5 caractères'); return; }
    if (i2iInsufficient)                { toast.error('Crédits insuffisants'); return; }
    setI2iLoading(true);
    try {
      const res = await fetch('/api/generate-image-to-image', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_url: i2iImageUrl, prompt: i2iPrompt.trim(), quality: i2iQuality, format: i2iFormat, count: i2iCount, strength: i2iStrength }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');
      const result: ImgResult = { urls: data.images, ids: data.image_ids || [], prompt: i2iPrompt.trim(), format: i2iFormat, quality: i2iQuality };
      setI2iResult(result);
      setSelectedI2i(data.images[0] || null);
      toast.success(`${data.images.length} image${data.images.length > 1 ? 's' : ''} générée${data.images.length > 1 ? 's' : ''} !`);
      fetchBalance();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setI2iLoading(false);
    }
  };

  const handleI2iKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerateI2i();
  };

  /* ── Free edit ─────────────────────────────────────────────────────────── */
  const activeImgId: string | undefined =
    activeTab === 'tti'
      ? imgResult?.ids?.[imgResult.urls.indexOf(selectedImg ?? '')]
      : activeTab === 'i2i'
        ? i2iResult?.ids?.[i2iResult.urls.indexOf(selectedI2i ?? '')]
        : undefined;

  const freeEditUsed   = !!activeImgId && freeEditUsedIds.has(activeImgId);
  const activeImgUrl   = activeTab === 'tti' ? selectedImg  : activeTab === 'i2i' ? selectedI2i  : null;
  const activeImgFmt   = activeTab === 'tti' ? imageFormat  : activeTab === 'i2i' ? i2iFormat     : '1:1';
  const activeImgQual  = activeTab === 'tti' ? imageQuality : activeTab === 'i2i' ? i2iQuality    : 'standard';
  const activeOrigProm = activeTab === 'tti' ? imgResult?.prompt : activeTab === 'i2i' ? i2iResult?.prompt : null;

  const canFreeEdit    = !freeEditLoading && (freeEditChips.length > 0 || freeEditComment.trim().length > 0);

  const handleFreeEdit = async () => {
    if (!activeImgId || !activeImgUrl) return;
    if (freeEditUsed)  { toast.error('Modification gratuite déjà utilisée'); return; }
    if (!canFreeEdit)  { toast.error('Choisissez au moins une amélioration'); return; }

    const enhancedPrompt = [activeOrigProm, ...freeEditChips, freeEditComment.trim()]
      .filter(Boolean).join(', ');

    setFreeEditLoading(true);
    try {
      const res  = await fetch('/api/free-edit-image', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_id: activeImgId, image_url: activeImgUrl, prompt: enhancedPrompt, format: activeImgFmt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');

      // Mark original as used
      setFreeEditUsedIds(prev => new Set([...prev, activeImgId!]));

      // Replace result with edited image (preserves free edit on new image)
      const newResult: ImgResult = {
        urls: data.images, ids: data.image_ids || [],
        prompt: enhancedPrompt, format: activeImgFmt, quality: activeImgQual,
      };
      if (activeTab === 'tti') { setImgResult(newResult); setSelectedImg(data.images[0] || null); }
      else                     { setI2iResult(newResult); setSelectedI2i(data.images[0] || null); }

      setFreeEditChips([]);
      setFreeEditComment('');
      toast.success('Image améliorée !');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setFreeEditLoading(false);
    }
  };

  const canGenerate = activeTab === 'product'
    ? !!imageUrl && !loading && !insufficient
    : !!prompt.trim() && !loading && !insufficient;

  /* ── Aspect ratio ──────────────────────────────────────────────────────── */
  const ratioStyle: React.CSSProperties = ({
    '9:16': { maxHeight: '100%', maxWidth: 'calc(100% * 9/16)', aspectRatio: '9/16' },
    '16:9': { maxWidth: '100%',  maxHeight: '100%',             aspectRatio: '16/9' },
    '1:1':  { maxWidth: 'min(100%,480px)', maxHeight: 'min(100%,480px)', aspectRatio: '1/1' },
  } as Record<string, React.CSSProperties>)[format];

  const imageRatioStyle: React.CSSProperties = ({
    '1:1':  { maxWidth: 'min(100%,480px)', maxHeight: 'min(100%,480px)', aspectRatio: '1/1' },
    '16:9': { maxWidth: '100%', maxHeight: '100%', aspectRatio: '16/9' },
    '9:16': { maxHeight: '100%', maxWidth: 'calc(100% * 9/16)', aspectRatio: '9/16' },
    '4:3':  { maxWidth: '100%', maxHeight: '100%', aspectRatio: '4/3' },
  } as Record<string, React.CSSProperties>)[imageFormat] ?? { maxWidth: 'min(100%,480px)', aspectRatio: '1/1' };

  const i2iRatioStyle: React.CSSProperties = ({
    '1:1':  { maxWidth: 'min(100%,480px)', maxHeight: 'min(100%,480px)', aspectRatio: '1/1' },
    '16:9': { maxWidth: '100%', maxHeight: '100%', aspectRatio: '16/9' },
    '9:16': { maxHeight: '100%', maxWidth: 'calc(100% * 9/16)', aspectRatio: '9/16' },
    '4:3':  { maxWidth: '100%', maxHeight: '100%', aspectRatio: '4/3' },
  } as Record<string, React.CSSProperties>)[i2iFormat] ?? { maxWidth: 'min(100%,480px)', aspectRatio: '1/1' };

  const activeRatioStyle = activeTab === 'tti' ? imageRatioStyle : activeTab === 'i2i' ? i2iRatioStyle : ratioStyle;

  const handleShare = async () => {
    if (!current?.video_url) return;
    try {
      if (navigator.share) await navigator.share({ title: 'DinarStudio', url: current.video_url });
      else { await navigator.clipboard.writeText(current.video_url); toast.success('Lien copié !'); }
    } catch { toast.error('Partage non disponible'); }
  };

  /* ── renderI2IControls ────────────────────────────────────────────────── */
  const renderI2IControls = () => (
    <div style={{ padding: '12px 12px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <CtrlCard title="Format" icon={Monitor}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 5 }}>
          {IMAGE_FORMATS.map(f => {
            const FmtIcon = f.icon;
            return (
              <button key={f.value} onClick={() => setI2iFormat(f.value as '1:1'|'16:9'|'9:16'|'4:3')}
                style={{ padding: '10px 6px', borderRadius: 9, fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', ...(i2iFormat === f.value ? pillOn : pillOff) }}>
                <FmtIcon style={{ width: 13, height: 13 }} />
                <span>{f.value}</span>
              </button>
            );
          })}
        </div>
      </CtrlCard>
      <CtrlCard title="Qualité" icon={Zap} accent>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          {[
            { value: 'standard', label: 'Standard', sub: 'Flux Dev' },
            { value: 'pro',      label: 'Pro',      sub: 'Flux Pro' },
          ].map(q => (
            <button key={q.value} onClick={() => setI2iQuality(q.value as 'standard'|'pro')}
              style={{ padding: '11px 8px', borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', ...(i2iQuality === q.value ? pillOn : pillOff) }}>
              <div>{q.label}</div>
              <div style={{ fontSize: 9, fontWeight: 400, marginTop: 3, opacity: 0.65 }}>{q.sub}</div>
            </button>
          ))}
        </div>
      </CtrlCard>
      <CtrlCard title="Nombre d'images" icon={ImageIcon}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <button onClick={() => setI2iCount(c => Math.max(1, c - 1))} disabled={i2iCount <= 1}
            style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: i2iCount <= 1 ? 'not-allowed' : 'pointer', opacity: i2iCount <= 1 ? 0.35 : 1, transition: 'all 140ms', ...(i2iCount > 1 ? pillOn : pillOff) }}>
            <Minus style={{ width: 14, height: 14 }} />
          </button>
          <span style={{ fontSize: 28, fontWeight: 900, color: 'var(--text)', fontFamily: 'var(--font-mono)', minWidth: 32, textAlign: 'center', lineHeight: 1 }}>
            {i2iCount}
          </span>
          <button onClick={() => setI2iCount(c => Math.min(4, c + 1))} disabled={i2iCount >= 4}
            style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: i2iCount >= 4 ? 'not-allowed' : 'pointer', opacity: i2iCount >= 4 ? 0.35 : 1, transition: 'all 140ms', ...(i2iCount < 4 ? pillOn : pillOff) }}>
            <Plus style={{ width: 14, height: 14 }} />
          </button>
        </div>
        <p style={{ marginTop: 8, fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>
          {i2iCreditCost} crédit{i2iCreditCost > 1 ? 's' : ''} au total
        </p>
      </CtrlCard>
      <CtrlCard title="Force de transformation" icon={SlidersHorizontal}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Fidèle</span>
            <span style={{ fontSize: 14, fontWeight: 900, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{i2iStrength.toFixed(2)}</span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Libre</span>
          </div>
          <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
            {/* Track */}
            <div style={{ position: 'absolute', left: 0, right: 0, height: 4, borderRadius: 99, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.2)' }} />
            {/* Fill */}
            <div style={{ position: 'absolute', left: 0, height: 4, borderRadius: 99, width: `${((i2iStrength - 0.1) / 0.9) * 100}%`, background: 'linear-gradient(90deg, #A855F7, #E879F9)' }} />
            <input
              type="range" min="0.1" max="1.0" step="0.05"
              value={i2iStrength}
              onChange={e => setI2iStrength(parseFloat(e.target.value))}
              style={{ position: 'absolute', left: 0, right: 0, width: '100%', opacity: 0, cursor: 'pointer', height: 20, margin: 0 }}
            />
          </div>
          <p style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>
            {i2iStrength <= 0.3 ? 'Légère retouche' : i2iStrength <= 0.6 ? 'Transformation modérée' : i2iStrength <= 0.85 ? 'Transformation forte' : 'Transformation totale'}
          </p>
        </div>
      </CtrlCard>
    </div>
  );

  /* ── renderImageControls ──────────────────────────────────────────────── */
  const renderImageControls = () => (
    <div style={{ padding: '12px 12px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <CtrlCard title="Format" icon={Monitor}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 5 }}>
          {IMAGE_FORMATS.map(f => {
            const FmtIcon = f.icon;
            return (
              <button key={f.value} onClick={() => setImageFormat(f.value as '1:1'|'16:9'|'9:16'|'4:3')}
                style={{ padding: '10px 6px', borderRadius: 9, fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', ...(imageFormat === f.value ? pillOn : pillOff) }}>
                <FmtIcon style={{ width: 13, height: 13 }} />
                <span>{f.value}</span>
              </button>
            );
          })}
        </div>
      </CtrlCard>
      <CtrlCard title="Qualité" icon={Zap} accent>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          {[
            { value: 'standard', label: 'Standard', sub: 'Flux Dev' },
            { value: 'pro',      label: 'Pro',      sub: 'Flux Pro' },
          ].map(q => (
            <button key={q.value} onClick={() => setImageQuality(q.value as 'standard'|'pro')}
              style={{ padding: '11px 8px', borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', ...(imageQuality === q.value ? pillOn : pillOff) }}>
              <div>{q.label}</div>
              <div style={{ fontSize: 9, fontWeight: 400, marginTop: 3, opacity: 0.65 }}>{q.sub}</div>
            </button>
          ))}
        </div>
      </CtrlCard>
      <CtrlCard title="Nombre d'images" icon={ImageIcon}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <button
            onClick={() => setImageCount(c => Math.max(1, c - 1))}
            disabled={imageCount <= 1}
            style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: imageCount <= 1 ? 'not-allowed' : 'pointer', opacity: imageCount <= 1 ? 0.35 : 1, transition: 'all 140ms', ...(imageCount > 1 ? pillOn : pillOff) }}>
            <Minus style={{ width: 14, height: 14 }} />
          </button>
          <span style={{ fontSize: 28, fontWeight: 900, color: 'var(--text)', fontFamily: 'var(--font-mono)', minWidth: 32, textAlign: 'center', lineHeight: 1 }}>
            {imageCount}
          </span>
          <button
            onClick={() => setImageCount(c => Math.min(4, c + 1))}
            disabled={imageCount >= 4}
            style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: imageCount >= 4 ? 'not-allowed' : 'pointer', opacity: imageCount >= 4 ? 0.35 : 1, transition: 'all 140ms', ...(imageCount < 4 ? pillOn : pillOff) }}>
            <Plus style={{ width: 14, height: 14 }} />
          </button>
        </div>
        <p style={{ marginTop: 8, fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>
          {imageCreditCost} crédit{imageCreditCost > 1 ? 's' : ''} au total
        </p>
      </CtrlCard>
    </div>
  );

  /* ── renderControls ────────────────────────────────────────────────────── */
  const renderControls = () => (
    <div style={{ padding: '12px 12px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {activeTab === 'ttv' && (
        <CtrlCard title="Image de départ" icon={Sparkles}>
          <ImageUpload value={imageUrl} onChange={setImageUrl} />
        </CtrlCard>
      )}
      <CtrlCard title="Style" icon={Sparkles}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          <button onClick={() => setStyle('')} style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'all 0.14s', ...(!style ? pillOn : pillOff) }}>
            Auto
          </button>
          {STYLES.map(s => (
            <button key={s.value} onClick={() => setStyle(style === s.value ? '' : s.value)}
              style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'all 0.14s', ...(style === s.value ? pillOn : pillOff) }}>
              {s.label}
            </button>
          ))}
        </div>
      </CtrlCard>
      <CtrlCard title="Durée" icon={Clock}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 5 }}>
          {DURATIONS.map(d => (
            <button key={d.value} onClick={() => setDuration(d.value as 5|10|15|20)}
              style={{ padding: '9px 4px', borderRadius: 9, fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', fontFamily: 'var(--font-mono)', ...(duration === d.value ? pillOn : pillOff) }}>
              {d.label}
            </button>
          ))}
        </div>
        <p style={{ marginTop: 7, fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>
          {DURATIONS.find(d => d.value === duration)?.description}
        </p>
      </CtrlCard>
      <CtrlCard title="Qualité" icon={Zap} accent>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          {QUALITIES.map(q => (
            <button key={q.value} onClick={() => setQuality(q.value as 'standard'|'pro')}
              style={{ padding: '11px 8px', borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', ...(quality === q.value ? pillOn : pillOff) }}>
              <div>{q.label}</div>
              <div style={{ fontSize: 9, fontWeight: 400, marginTop: 3, opacity: 0.65 }}>{q.description.split(' · ')[0]}</div>
            </button>
          ))}
        </div>
      </CtrlCard>
      <CtrlCard title="Format" icon={Monitor}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 5 }}>
          {FORMATS.map(f => {
            const FmtIcon = ({ '9:16': Smartphone, '16:9': Monitor, '1:1': Square } as Record<string, React.ElementType>)[f.value];
            return (
              <button key={f.value} onClick={() => setFormat(f.value as '9:16'|'16:9'|'1:1')}
                style={{ padding: '10px 6px', borderRadius: 9, fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.14s', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', ...(format === f.value ? pillOn : pillOff) }}>
                {FmtIcon && <FmtIcon style={{ width: 13, height: 13 }} />}
                <span>{f.value}</span>
              </button>
            );
          })}
        </div>
        <p style={{ marginTop: 7, fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>
          {FORMATS.find(f => f.value === format)?.description}
        </p>
      </CtrlCard>
    </div>
  );

  /* ════════════════════════════════════════════════════════════════════════
     RENDER
  ════════════════════════════════════════════════════════════════════════ */
  return (
    <div style={{ height: '100vh', overflow: 'hidden', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column' }}>
      <AppHeader />

      {/* ── ModeTabs row ── */}
      <div style={{
        display: 'flex', alignItems: 'stretch',
        padding: '0 18px',
        borderBottom: BD,
        background: 'rgba(8,8,16,0.45)',
        flexShrink: 0,
      }}>
        {([
          { id: 'ttv'     as TabId, label: 'Text-to-Video', icon: Type      },
          { id: 'product' as TabId, label: 'Product Shot',  icon: Package   },
          { id: 'tti'     as TabId, label: 'Text-to-Image', icon: ImageIcon },
          { id: 'i2i'     as TabId, label: 'Image-to-Image', icon: RefreshCw, badge: 'NEW' },
        ]).map(tab => {
          const TabIcon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                position: 'relative',
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '10px 14px 14px',
                color: active ? 'var(--text)' : 'var(--text-muted)',
                fontWeight: 500, fontSize: 12.5,
                background: 'none', border: 'none', cursor: 'pointer',
                transition: 'color 120ms',
              }}
            >
              <TabIcon style={{ width: 14, height: 14 }} />
              {tab.label}
              {tab.badge && (
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.06em', padding: '2px 6px', borderRadius: 4, background: 'linear-gradient(135deg,#A855F7,#E879F9)', color: '#fff' }}>
                  {tab.badge}
                </span>
              )}
              {active && (
                <span style={{ position: 'absolute', left: 10, right: 10, bottom: -1, height: 2, background: 'linear-gradient(90deg, transparent, var(--accent) 30%, var(--accent-bright) 70%, transparent)', borderRadius: 2 }} />
              )}
            </button>
          );
        })}

        <div style={{ flex: 1 }} />

        {/* Mobile controls toggle */}
        <div className="flex lg:hidden" style={{ alignItems: 'center' }}>
          <button onClick={() => setControlsOpen(v => !v)}
            style={{ width: 32, height: 32, borderRadius: 7, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <SlidersHorizontal style={{ width: 13, height: 13 }} />
          </button>
        </div>
      </div>

      {/* ── 3-column main ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* ══ LEFT: History sidebar — collapsed ══ */}
        {historyCollapsed && (
          <aside className="hidden lg:flex flex-col" style={{
            width: 52, flexShrink: 0,
            background: 'var(--bg-sidebar)',
            borderRight: BD, minHeight: 0,
            transition: 'width 240ms cubic-bezier(.4,.0,.2,1)',
          }}>
            <button
              onClick={() => setHistoryCollapsed(false)}
              title="Afficher l'historique"
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                padding: '14px 6px 12px',
                color: 'var(--text-dim)',
                borderWidth: '0 0 1px', borderStyle: 'solid', borderColor: 'var(--line)',
                cursor: 'pointer', background: 'transparent', width: '100%',
              }}
            >
              <ChevronRight style={{ width: 14, height: 14 }} />
              <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.10em', textTransform: 'uppercase' as const, writingMode: 'vertical-rl' as const, transform: 'rotate(180deg)', color: 'var(--text-dim)' }}>
                Vidéos
              </span>
              <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 999, background: 'rgba(168,85,247,0.18)', color: 'var(--accent-bright)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.30)', fontFamily: 'var(--font-mono)' }}>
                {history.length}
              </span>
            </button>

            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {history.slice(0, 12).map(gen => {
                const isActive = current?.id === gen.id;
                const bg = gen.status === 'completed'
                  ? 'linear-gradient(135deg, #1a3a1a, #2d5a2d)'
                  : gen.status === 'failed'
                    ? 'linear-gradient(135deg, #3a1a1a, #5a2d2d)'
                    : 'linear-gradient(135deg, #1a1a3a, #2d2d5a)';
                return (
                  <button
                    key={gen.id}
                    onClick={() => setCurrent(gen)}
                    title={gen.prompt}
                    style={{
                      position: 'relative', width: 36, height: 36, borderRadius: 7,
                      background: bg, overflow: 'hidden', cursor: 'pointer',
                      boxShadow: isActive ? '0 0 0 2px var(--accent-bright)' : 'inset 0 0 0 1px rgba(255,255,255,0.06)',
                      border: 'none', flexShrink: 0,
                      transition: 'transform 140ms, box-shadow 140ms',
                    }}
                  >
                    {isActive && <span style={{ position: 'absolute', top: 2, right: 2, width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-bright)', boxShadow: '0 0 6px var(--accent-bright)' }} />}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* ══ LEFT: History sidebar — expanded ══ */}
        {!historyCollapsed && (
          <aside className="hidden lg:flex flex-col" style={{
            width: 224, flexShrink: 0,
            background: 'var(--bg-sidebar)',
            borderRight: BD, minHeight: 0,
            transition: 'width 240ms cubic-bezier(.4,.0,.2,1)',
          }}>
            {/* Head */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 14px 10px', borderBottom: BC }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase' as const, color: 'var(--text-dim)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-bright)', boxShadow: '0 0 8px var(--accent-bright)', display: 'inline-block' }} />
                Vos vidéos
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button onClick={() => fetchGenerations()}
                  style={{ width: 26, height: 26, borderRadius: 7, display: 'grid', placeItems: 'center', color: 'var(--text-dim)', background: 'var(--bg-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', cursor: 'pointer' }}
                  title="Rafraîchir">
                  <RefreshCw style={{ width: 12, height: 12 }} />
                </button>
                <button onClick={() => setHistoryCollapsed(true)}
                  style={{ width: 26, height: 26, borderRadius: 7, display: 'grid', placeItems: 'center', color: 'var(--text-dim)', background: 'var(--bg-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', cursor: 'pointer' }}
                  title="Réduire">
                  <ChevronLeft style={{ width: 12, height: 12 }} />
                </button>
              </div>
            </div>

            {/* Filter pill */}
            <div style={{ display: 'flex', gap: 5, padding: '10px 14px' }}>
              <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 999, background: 'rgba(168,85,247,0.14)', color: 'var(--text)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.25)' }}>
                Tout · {history.length}
              </span>
            </div>

            {/* List */}
            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '2px 10px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {history.length === 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: 12, padding: '32px 0' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(168,85,247,0.08)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Film style={{ width: 20, height: 20, color: 'var(--text-muted)' }} />
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.5 }}>Aucune vidéo<br />générée</p>
                </div>
              ) : (
                <>
                  {history.map((gen, i) => {
                    const isActive = current?.id === gen.id;
                    const statusColor = gen.status === 'completed' ? '#4ade80' : gen.status === 'failed' ? '#f87171' : '#E879F9';
                    const StatusIcon = gen.status === 'completed' ? CheckCircle2 : gen.status === 'failed' ? XCircle : Loader2;
                    const thumbBg = gen.status === 'completed'
                      ? 'linear-gradient(135deg, rgba(74,222,128,0.12), rgba(21,128,61,0.20))'
                      : gen.status === 'failed'
                        ? 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(127,29,29,0.15))'
                        : 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(76,29,149,0.20))';

                    return (
                      <button
                        key={gen.id}
                        onClick={() => setCurrent(gen)}
                        className="sidebar-item-in"
                        style={{
                          display: 'flex', flexDirection: 'column', gap: 7,
                          padding: 8, borderRadius: 10, textAlign: 'left',
                          background: isActive ? 'linear-gradient(180deg, rgba(168,85,247,0.16), rgba(168,85,247,0.06))' : 'transparent',
                          borderWidth: 1, borderStyle: 'solid', borderColor: isActive ? 'rgba(168,85,247,0.45)' : 'transparent',
                          cursor: 'pointer', transition: 'all 140ms',
                          animationDelay: `${i * 0.03}s`,
                        }}
                        onMouseEnter={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.025)'; (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'; } }}
                        onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.transform = 'none'; } }}
                      >
                        {/* Thumbnail */}
                        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', borderRadius: 7, overflow: 'hidden', background: thumbBg, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)' }}>
                          <span style={{ position: 'absolute', left: 6, bottom: 6, fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 4, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', color: '#fff' }}>
                            {gen.duration}s
                          </span>
                          <span style={{ position: 'absolute', right: 6, bottom: 6, fontSize: 9, fontWeight: 600, padding: '2px 6px', borderRadius: 4, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', color: '#fff', fontFamily: 'var(--font-mono)' }}>
                            {gen.format}
                          </span>
                          {isActive && (
                            <span style={{ position: 'absolute', left: 6, top: 6, display: 'flex', alignItems: 'center', gap: 5, fontSize: 9, fontWeight: 700, padding: '3px 7px', borderRadius: 4, background: 'rgba(168,85,247,0.85)', color: '#fff' }}>
                              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', display: 'inline-block' }} />
                              En lecture
                            </span>
                          )}
                        </div>
                        {/* Meta */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                          <div style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--text)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, lineHeight: 1.35 }}>
                            {gen.prompt?.slice(0, 60) || `Génération #${i + 1}`}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: 'var(--text-muted)' }}>
                            <StatusIcon className={gen.status === 'processing' || gen.status === 'pending' ? 'animate-spin' : ''} style={{ width: 10, height: 10, color: statusColor }} />
                            <span style={{ color: statusColor }}>
                              {gen.status === 'completed' ? 'Terminé' : gen.status === 'failed' ? 'Échec' : 'En cours…'}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  <div style={{ fontSize: 10, textAlign: 'center', color: 'var(--text-muted)', padding: '12px 0 4px', opacity: 0.6 }}>
                    Fin de l&apos;historique
                  </div>
                </>
              )}
            </div>
          </aside>
        )}

        {/* ══ CENTER: Preview zone ══ */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0, background: 'var(--bg-base)' }}>

          {/* Head row — breadcrumbs + chips */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '9px 18px', borderBottom: BC, flexShrink: 0,
            background: 'rgba(8,8,16,0.3)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
              <span>Studio</span>
              <ChevronRight style={{ width: 11, height: 11, opacity: 0.4 }} />
              <span style={{ color: 'var(--text-dim)' }}>{activeTab === 'product' ? 'Product Shot' : activeTab === 'tti' ? 'Text-to-Image' : activeTab === 'i2i' ? 'Image-to-Image' : 'Text-to-Video'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              {(activeTab === 'tti'
                ? [imageFormat, `×${imageCount}`, imageQuality === 'pro' ? 'Flux Pro' : 'Flux Dev']
                : activeTab === 'i2i'
                  ? [i2iFormat, `×${i2iCount}`, `str ${i2iStrength.toFixed(2)}`, i2iQuality === 'pro' ? 'Flux Pro' : 'Flux Dev']
                  : [format, `${duration}s`, quality === 'pro' ? 'Kling Pro' : 'Kling Std']
              ).map(chip => (
                <span key={chip} style={{ fontSize: 10, padding: '3px 8px', background: 'var(--bg-panel)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', borderRadius: 4, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Stage */}
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden', padding: 24,
            background: 'radial-gradient(ellipse at 50% 25%, rgba(168,85,247,0.22) 0%, rgba(124,58,237,0.08) 50%, var(--bg-base) 72%)',
          }}>
            {/* Grid */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(168,85,247,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.07) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at center, transparent 40%, var(--bg-base) 80%)' }} />

            {/* Preview frame */}
            <div
              className={
                (activeTab === 'tti' ? imageLoading : activeTab === 'i2i' ? i2iLoading : loading) ? 'border-glow-fast' :
                (activeTab === 'tti' ? !!selectedImg : activeTab === 'i2i' ? !!selectedI2i : !!current?.video_url) ? 'border-glow-ready' :
                'border-glow'
              }
              style={{
                ...activeRatioStyle,
                width: '100%', height: '100%',
                borderRadius: 18, overflow: 'hidden', position: 'relative',
                border: `2px solid ${loading ? 'rgba(168,85,247,0.5)' : 'rgba(168,85,247,0.18)'}`,
                transition: 'border-color 0.4s', zIndex: 1,
              }}
            >

              {/* LOADING — SVG circular arc */}
              {activeTab !== 'tti' && loading && (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.05) 45%, var(--bg-base) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
                  <div style={{ position: 'relative', width: 120, height: 120 }}>
                    <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', inset: 0 }}>
                      <defs>
                        <linearGradient id="progGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#A855F7" />
                          <stop offset="100%" stopColor="#E879F9" />
                        </linearGradient>
                      </defs>
                      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="url(#progGrad)" strokeWidth="6"
                        strokeDasharray={`${2 * Math.PI * 52 * 0.6} ${2 * Math.PI * 52 * 0.4}`}
                        strokeLinecap="round"
                        transform="rotate(-90 60 60)"
                        style={{ animation: 'spin 1.8s linear infinite' }}
                      />
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s ease-in-out infinite' }}>
                        <Sparkles style={{ width: 18, height: 18, color: '#E879F9' }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Génération en cours…</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>environ 2–3 minutes</p>
                  </div>
                  {/* Stage indicators */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {['Analyse', 'Frames', 'Animation', 'Encodage'].map((stage, i) => (
                      <div key={stage} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{stage}</span>
                        {i < 3 && <span style={{ width: 14, height: 1, background: 'var(--line-strong)', display: 'inline-block' }} />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* VIDEO READY */}
              {activeTab !== 'tti' && !loading && current?.video_url && (
                <div style={{ width: '100%', height: '100%', position: 'relative', background: '#000', overflow: 'hidden' }}>
                  <video src={current.video_url} muted playsInline aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(18px)', transform: 'scale(1.08)', opacity: 0.45, pointerEvents: 'none' }} />
                  <video
                    ref={videoRef}
                    src={current.video_url}
                    autoPlay loop muted playsInline
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    style={{ position: 'relative', width: '100%', height: '100%', objectFit: 'contain', zIndex: 1 }}
                  />
                  {/* Play/pause hover overlay */}
                  <button
                    onClick={() => { const v = videoRef.current; if (v) { if (v.paused) { v.play(); } else { v.pause(); } } }}
                    className="video-overlay-btn"
                    style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0, transition: 'opacity 200ms' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0'; }}
                  >
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {videoPlaying
                        ? <Pause style={{ width: 20, height: 20, color: '#fff' }} fill="#fff" />
                        : <Play  style={{ width: 20, height: 20, color: '#fff', marginLeft: 2 }} fill="#fff" />}
                    </div>
                  </button>
                </div>
              )}

              {/* PROCESSING */}
              {activeTab !== 'tti' && !loading && current && !current.video_url && (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.05) 45%, var(--bg-base) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                  <Loader2 className="animate-spin" style={{ width: 32, height: 32, color: '#E879F9' }} />
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Traitement en cours…</p>
                </div>
              )}

              {/* EMPTY — VIDEO */}
              {activeTab !== 'tti' && !loading && !current && (
                <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 40%, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.06) 50%, var(--bg-base) 82%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                  <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.10)', animation: 'borderGlow 4s ease-in-out infinite' }} />
                    <div style={{ position: 'absolute', inset: 14, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.18)', animation: 'borderGlow 4s ease-in-out infinite 0.7s' }} />
                    <div className="icon-float" style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(168,85,247,0.1)', border: '2px solid rgba(168,85,247,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(168,85,247,0.15)' }}>
                      <Wand2 style={{ width: 20, height: 20, color: '#A855F7' }} />
                    </div>
                    <div style={{ position: 'absolute', inset: 0, animation: 'spin 6s linear infinite', borderRadius: '50%' }}>
                      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 6, height: 6, borderRadius: '50%', background: '#E879F9', boxShadow: '0 0 8px rgba(232,121,249,0.8)' }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6 }}>
                      {activeTab === 'product' ? 'Uploadez un produit ci-dessous' : 'Votre vidéo apparaîtra ici'}
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {activeTab === 'product' ? 'Choisissez un type de mouvement' : 'Décrivez une scène dans la barre du bas'}
                    </p>
                  </div>
                  {/* Suggest chips */}
                  {activeTab === 'ttv' && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center', maxWidth: 380, marginTop: 4 }}>
                      {SUGGEST_PROMPTS.map(s => (
                        <button
                          key={s}
                          onClick={() => { setPrompt(s); setTimeout(() => textareaRef.current?.focus(), 0); }}
                          style={{ fontSize: 11, fontWeight: 500, padding: '6px 12px', borderRadius: 999, background: 'rgba(168,85,247,0.08)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.20)', color: 'var(--text-dim)', cursor: 'pointer', transition: 'all 140ms' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(168,85,247,0.15)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(168,85,247,0.08)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-dim)'; }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ── TTI: LOADING ── */}
              {activeTab === 'tti' && imageLoading && (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.05) 45%, var(--bg-base) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                  <div style={{ position: 'relative', width: 96, height: 96 }}>
                    <svg width="96" height="96" viewBox="0 0 96 96" style={{ position: 'absolute', inset: 0 }}>
                      <defs>
                        <linearGradient id="imgGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#A855F7" />
                          <stop offset="100%" stopColor="#E879F9" />
                        </linearGradient>
                      </defs>
                      <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                      <circle cx="48" cy="48" r="42" fill="none" stroke="url(#imgGrad)" strokeWidth="5"
                        strokeDasharray={`${2 * Math.PI * 42 * 0.7} ${2 * Math.PI * 42 * 0.3}`}
                        strokeLinecap="round" transform="rotate(-90 48 48)"
                        style={{ animation: 'spin 1.4s linear infinite' }}
                      />
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s ease-in-out infinite' }}>
                        <ImageIcon style={{ width: 16, height: 16, color: '#E879F9' }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Génération en cours…</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>environ 15–30 secondes</p>
                  </div>
                </div>
              )}

              {/* ── TTI: RESULTS ── */}
              {activeTab === 'tti' && !imageLoading && selectedImg && imgResult && (
                <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  {/* Main image */}
                  <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={selectedImg} alt={imgResult.prompt} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
                  </div>
                  {/* Thumbnail strip when multiple */}
                  {imgResult.urls.length > 1 && (
                    <div style={{ display: 'flex', gap: 5, padding: '6px 8px', background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0, justifyContent: 'center' }}>
                      {imgResult.urls.map((url, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedImg(url)}
                          style={{ width: 44, height: 44, borderRadius: 6, overflow: 'hidden', border: `2px solid ${selectedImg === url ? '#A855F7' : 'rgba(255,255,255,0.15)'}`, background: 'transparent', cursor: 'pointer', flexShrink: 0, padding: 0, transition: 'border-color 140ms' }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={url} alt={`Image ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ── I2I: LOADING ── */}
              {activeTab === 'i2i' && i2iLoading && (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.05) 45%, var(--bg-base) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                  <div style={{ position: 'relative', width: 96, height: 96 }}>
                    <svg width="96" height="96" viewBox="0 0 96 96" style={{ position: 'absolute', inset: 0 }}>
                      <defs>
                        <linearGradient id="i2iGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#A855F7" />
                          <stop offset="100%" stopColor="#E879F9" />
                        </linearGradient>
                      </defs>
                      <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                      <circle cx="48" cy="48" r="42" fill="none" stroke="url(#i2iGrad)" strokeWidth="5"
                        strokeDasharray={`${2 * Math.PI * 42 * 0.7} ${2 * Math.PI * 42 * 0.3}`}
                        strokeLinecap="round" transform="rotate(-90 48 48)"
                        style={{ animation: 'spin 1.4s linear infinite' }}
                      />
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s ease-in-out infinite' }}>
                        <RefreshCw style={{ width: 16, height: 16, color: '#E879F9' }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Transformation en cours…</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>environ 15–30 secondes</p>
                  </div>
                  {i2iImageUrl && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px', borderRadius: 10, background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={i2iImageUrl} alt="source" style={{ width: 36, height: 36, borderRadius: 6, objectFit: 'cover', border: '1px solid rgba(168,85,247,0.3)' }} />
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>→</span>
                      <div style={{ width: 36, height: 36, borderRadius: 6, background: 'rgba(168,85,247,0.15)', border: '1px dashed rgba(168,85,247,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Sparkles style={{ width: 14, height: 14, color: '#E879F9' }} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── I2I: RESULTS ── */}
              {activeTab === 'i2i' && !i2iLoading && selectedI2i && i2iResult && (
                <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={selectedI2i} alt={i2iResult.prompt} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
                  </div>
                  {i2iResult.urls.length > 1 && (
                    <div style={{ display: 'flex', gap: 5, padding: '6px 8px', background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0, justifyContent: 'center' }}>
                      {i2iResult.urls.map((url, i) => (
                        <button key={i} onClick={() => setSelectedI2i(url)}
                          style={{ width: 44, height: 44, borderRadius: 6, overflow: 'hidden', border: `2px solid ${selectedI2i === url ? '#A855F7' : 'rgba(255,255,255,0.15)'}`, background: 'transparent', cursor: 'pointer', flexShrink: 0, padding: 0, transition: 'border-color 140ms' }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={url} alt={`Image ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ── I2I: EMPTY ── */}
              {activeTab === 'i2i' && !i2iLoading && !selectedI2i && (
                <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 40%, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.06) 50%, var(--bg-base) 82%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                  <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.10)', animation: 'borderGlow 4s ease-in-out infinite' }} />
                    <div style={{ position: 'absolute', inset: 14, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.18)', animation: 'borderGlow 4s ease-in-out infinite 0.7s' }} />
                    <div className="icon-float" style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(168,85,247,0.1)', border: '2px solid rgba(168,85,247,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(168,85,247,0.15)' }}>
                      <RefreshCw style={{ width: 20, height: 20, color: '#A855F7' }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6 }}>Uploadez une image source</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>et décrivez la transformation dans la barre du bas</p>
                  </div>
                </div>
              )}

              {/* ── TTI: EMPTY ── */}
              {activeTab === 'tti' && !imageLoading && !selectedImg && (
                <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 40%, rgba(168,85,247,0.14) 0%, rgba(124,58,237,0.06) 50%, var(--bg-base) 82%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                  <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.10)', animation: 'borderGlow 4s ease-in-out infinite' }} />
                    <div style={{ position: 'absolute', inset: 14, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.18)', animation: 'borderGlow 4s ease-in-out infinite 0.7s' }} />
                    <div className="icon-float" style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(168,85,247,0.1)', border: '2px solid rgba(168,85,247,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(168,85,247,0.15)' }}>
                      <ImageIcon style={{ width: 20, height: 20, color: '#A855F7' }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-dim)', marginBottom: 6 }}>Votre image apparaîtra ici</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Décrivez une scène dans la barre du bas</p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center', maxWidth: 380 }}>
                    {IMAGE_SUGGEST_PROMPTS.map(s => (
                      <button
                        key={s}
                        onClick={() => { setImagePrompt(s); setTimeout(() => imagePromptRef.current?.focus(), 0); }}
                        style={{ fontSize: 11, fontWeight: 500, padding: '6px 12px', borderRadius: 999, background: 'rgba(168,85,247,0.08)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.20)', color: 'var(--text-dim)', cursor: 'pointer', transition: 'all 140ms' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(168,85,247,0.15)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(168,85,247,0.08)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-dim)'; }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions row — I2I images */}
          {activeTab === 'i2i' && !i2iLoading && selectedI2i && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 20px 10px', borderTop: BC, flexShrink: 0, background: 'var(--bg-base)' }}>
              <a href={selectedI2i} download target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 9, background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.15)', whiteSpace: 'nowrap' }}>
                <Download style={{ width: 14, height: 14 }} />
                Télécharger
              </a>
              <button
                onClick={() => { if (i2iResult?.prompt) setI2iPrompt(i2iResult.prompt); setTimeout(() => i2iPromptRef.current?.focus(), 0); }}
                className="btn-bounce"
                style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--bg-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-dim)' }}
                title="Régénérer">
                <RefreshCw style={{ width: 15, height: 15 }} />
              </button>
              <div style={{ flex: 1 }} />
              {i2iResult?.prompt && (
                <p style={{ fontSize: 11, color: 'var(--text-muted)', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {i2iResult.prompt}
                </p>
              )}
            </div>
          )}

          {/* Actions row — TTI images */}
          {activeTab === 'tti' && !imageLoading && selectedImg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 20px 10px', borderTop: BC, flexShrink: 0, background: 'var(--bg-base)' }}>
              <a href={selectedImg} download target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 9, background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.15)', whiteSpace: 'nowrap' }}>
                <Download style={{ width: 14, height: 14 }} />
                Télécharger
              </a>
              <button
                onClick={() => { if (imgResult?.prompt) setImagePrompt(imgResult.prompt); setTimeout(() => imagePromptRef.current?.focus(), 0); }}
                className="btn-bounce"
                style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--bg-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-dim)' }}
                title="Régénérer">
                <RefreshCw style={{ width: 15, height: 15 }} />
              </button>
              <div style={{ flex: 1 }} />
              {imgResult?.prompt && (
                <p style={{ fontSize: 11, color: 'var(--text-muted)', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {imgResult.prompt}
                </p>
              )}
            </div>
          )}

          {/* ── FREE EDIT PANEL — images only (TTI + I2I) ── */}
          {(activeTab === 'tti' || activeTab === 'i2i') && !!activeImgUrl && !!activeImgId && (
            <div style={{ borderTop: BC, padding: '12px 20px 14px', background: 'rgba(8,8,16,0.85)', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Sparkles style={{ width: 13, height: 13, color: '#E879F9' }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-dim)', letterSpacing: '0.06em' }}>
                  Améliorer cette image
                </span>
                {!freeEditUsed && (
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 999, background: 'rgba(74,222,128,0.14)', border: '1px solid rgba(74,222,128,0.28)', color: '#4ade80' }}>
                    GRATUIT
                  </span>
                )}
              </div>

              {freeEditUsed ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 13px', borderRadius: 9, background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.12)' }}>
                  <CheckCircle2 style={{ width: 13, height: 13, color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Modification gratuite utilisée pour cette image</span>
                </div>
              ) : (
                <>
                  {/* Chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                    {FREE_EDIT_CHIPS.map(chip => {
                      const sel = freeEditChips.includes(chip);
                      return (
                        <button key={chip}
                          onClick={() => setFreeEditChips(prev => sel ? prev.filter(c => c !== chip) : [...prev, chip])}
                          style={{ fontSize: 11, fontWeight: 600, padding: '5px 11px', borderRadius: 999, cursor: 'pointer', transition: 'all 140ms', ...(sel ? pillOn : pillOff) }}>
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                  {/* Comment + button */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      value={freeEditComment}
                      onChange={e => setFreeEditComment(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') handleFreeEdit(); }}
                      placeholder="Ajouter une instruction libre…"
                      maxLength={200}
                      style={{ flex: 1, background: 'var(--bg-panel)', border: `1px solid var(--line-strong)`, borderRadius: 9, padding: '8px 12px', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: 'inherit', minWidth: 0 }}
                    />
                    <button
                      onClick={handleFreeEdit}
                      disabled={!canFreeEdit}
                      className={canFreeEdit ? 'gen-btn-active btn-bounce' : ''}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '9px 16px', borderRadius: 9, flexShrink: 0,
                        fontSize: 13, fontWeight: 700, border: 'none', whiteSpace: 'nowrap',
                        cursor: canFreeEdit ? 'pointer' : 'not-allowed', transition: 'all 0.2s',
                        ...(canFreeEdit
                          ? { background: 'linear-gradient(135deg,#4ade80,#22c55e)', color: '#052e16', boxShadow: '0 4px 14px -4px rgba(74,222,128,0.45)' }
                          : { background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.08)' }
                        ),
                      }}
                    >
                      {freeEditLoading
                        ? <Loader2 className="animate-spin" style={{ width: 14, height: 14 }} />
                        : <Sparkles style={{ width: 14, height: 14 }} />}
                      {freeEditLoading ? 'Modification…' : '✨ Modifier (gratuit)'}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Actions row — below video, only when ready */}
          {!loading && current?.video_url && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 20px 10px', borderTop: BC, flexShrink: 0, background: 'var(--bg-base)' }}>
              <a href={current.video_url} download
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 9, background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.15)', whiteSpace: 'nowrap' }}>
                <Download style={{ width: 14, height: 14 }} />
                Télécharger
              </a>
              <button onClick={handleShare}
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderRadius: 9, background: 'var(--bg-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line-strong)', color: 'var(--text-dim)', fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                <Share2 style={{ width: 14, height: 14 }} />
                Partager
              </button>
              <button
                onClick={() => { if (current?.prompt) setPrompt(current.prompt); setTimeout(() => textareaRef.current?.focus(), 0); }}
                className="btn-bounce"
                style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--bg-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-dim)' }}
                title="Régénérer">
                <RefreshCw style={{ width: 15, height: 15 }} />
              </button>
              <div style={{ flex: 1 }} />
              {current.prompt && (
                <p style={{ fontSize: 11, color: 'var(--text-muted)', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {current.prompt}
                </p>
              )}
            </div>
          )}
        </main>

        {/* ══ RIGHT: Controls panel ══ */}
        <aside className="hidden lg:flex flex-col" style={{
          width: 260, flexShrink: 0, minHeight: 0,
          background: 'var(--bg-panel)', borderLeft: BD, overflowY: 'auto',
        }}>
          <div style={{ padding: '10px 14px 8px', borderBottom: BC, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#E879F9', boxShadow: '0 0 6px rgba(232,121,249,0.8)' }} />
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: 'var(--text-muted)' }}>Contrôles</span>
          </div>
          {activeTab === 'tti' ? renderImageControls() : activeTab === 'i2i' ? renderI2IControls() : renderControls()}
        </aside>

        {/* Controls drawer — mobile */}
        {controlsOpen && (
          <>
            <div className="lg:hidden" onClick={() => setControlsOpen(false)}
              style={{ position: 'fixed', inset: 0, zIndex: 49, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }} />
            <div className="lg:hidden" style={{
              position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
              maxHeight: '76vh', overflowY: 'auto',
              background: 'var(--bg-panel)', borderTop: BD,
              borderRadius: '20px 20px 0 0',
              animation: 'slide-in-bottom 0.3s cubic-bezier(0.16,1,0.3,1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px 0' }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' as const }}>Contrôles</span>
                <button onClick={() => setControlsOpen(false)}
                  style={{ width: 28, height: 28, borderRadius: 7, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--line)', background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <X style={{ width: 13, height: 13 }} />
                </button>
              </div>
              {activeTab === 'tti' ? renderImageControls() : activeTab === 'i2i' ? renderI2IControls() : renderControls()}
            </div>
          </>
        )}
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          PROMPT BAR
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{ position: 'relative', flexShrink: 0 }}>

        {/* Cost badge */}
        {/* Cost badge — hidden for TTI (cost shown inside controls) */}
        {activeTab !== 'tti' && (
        <div style={{
          position: 'absolute', top: -44, right: 20,
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 12px 6px 10px', borderRadius: 10,
          background: 'rgba(13,13,26,0.96)',
          backdropFilter: 'blur(16px)',
          borderWidth: 1, borderStyle: 'solid', borderColor: insufficient ? 'rgba(239,68,68,0.45)' : 'rgba(168,85,247,0.35)',
          boxShadow: insufficient ? '0 4px 20px rgba(239,68,68,0.15)' : '0 4px 20px rgba(168,85,247,0.2)',
          transition: 'border-color 0.2s, box-shadow 0.2s',
          zIndex: 10,
        }}>
          <div style={{
            width: 24, height: 24, borderRadius: 7,
            background: insufficient ? 'rgba(239,68,68,0.15)' : 'rgba(168,85,247,0.15)',
            borderWidth: 1, borderStyle: 'solid', borderColor: insufficient ? 'rgba(239,68,68,0.3)' : 'rgba(168,85,247,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Zap style={{ width: 12, height: 12, color: insufficient ? '#f87171' : '#E879F9' }} fill={insufficient ? '#f87171' : '#E879F9'} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: insufficient ? '#f87171' : 'var(--text)', lineHeight: 1, fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-mono)' }}>
                {creditCost}
              </span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500 }}>
                crédit{creditCost > 1 ? 's' : ''}
              </span>
              {(!!imageUrl || activeTab === 'product') && (
                <span style={{ fontSize: 8, color: '#f87171', background: 'rgba(239,68,68,0.1)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(239,68,68,0.2)', borderRadius: 3, padding: '0px 4px', marginLeft: 2 }}>
                  i2v
                </span>
              )}
            </div>
            {creditBalance !== null && (
              <span style={{ fontSize: 9, color: insufficient ? '#f87171' : 'var(--text-muted)', fontWeight: 500 }}>
                {insufficient ? '⚠ Insuffisant' : `Solde : ${creditBalance}`}
              </span>
            )}
          </div>
          {planCredits > 0 && creditBalance !== null && !insufficient && (
            <div style={{ width: 40, height: 3, borderRadius: 99, background: 'rgba(168,85,247,0.1)', overflow: 'hidden', alignSelf: 'center' }}>
              <div style={{ height: '100%', borderRadius: 99, width: `${Math.min(100, (creditBalance / planCredits) * 100)}%`, background: 'linear-gradient(90deg,#A855F7,#E879F9)', transition: 'width 0.5s' }} />
            </div>
          )}
        </div>
        )}

        {/* Prompt dock */}
        <div style={{
          background: 'linear-gradient(180deg, rgba(8,8,16,0) 0%, rgba(8,8,16,0.85) 30%, rgba(8,8,16,1) 100%)',
          borderTop: '1px solid var(--line)',
          padding: '10px 18px 14px',
          backdropFilter: 'blur(10px)',
        }}>

          {/* IMAGE-TO-IMAGE */}
          {activeTab === 'i2i' && (
            <div className="tab-slide-in" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Source image area */}
              {!i2iImageUrl ? (
                <div>
                  <ImageUpload value={i2iImageUrl} onChange={setI2iImageUrl} />
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 10, background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.22)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i2iImageUrl} alt="source" style={{ width: 48, height: 48, borderRadius: 7, objectFit: 'cover', border: '1px solid rgba(168,85,247,0.3)', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: '#A855F7', marginBottom: 2 }}>Image source</p>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {i2iImageUrl.length < 55 ? i2iImageUrl : i2iImageUrl.slice(0, 52) + '…'}
                    </p>
                  </div>
                  <button onClick={() => setI2iImageUrl('')}
                    style={{ fontSize: 11, fontWeight: 600, padding: '5px 10px', borderRadius: 7, background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)', color: 'var(--text-dim)', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    Changer
                  </button>
                  <button onClick={() => { setI2iImageUrl(''); setI2iResult(null); setSelectedI2i(null); }}
                    style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                    <X style={{ width: 13, height: 13 }} />
                  </button>
                </div>
              )}
              {/* Prompt + generate */}
              <div style={{
                display: 'flex', alignItems: 'flex-end', gap: 10,
                padding: '10px 10px 10px 14px',
                background: 'var(--bg-panel)',
                borderRadius: 12,
                borderWidth: 1, borderStyle: 'solid', borderColor: i2iFocused ? 'rgba(168,85,247,0.50)' : 'var(--line-strong)',
                boxShadow: '0 4px 24px -8px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)',
                transition: 'border-color 160ms',
              }}>
                <span style={{ width: 28, height: 28, borderRadius: 7, display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(232,121,249,0.12))', color: 'var(--accent-bright)', flexShrink: 0, marginBottom: 4 }}>
                  <Sparkles style={{ width: 13, height: 13 }} />
                </span>
                <textarea
                  ref={i2iPromptRef}
                  value={i2iPrompt}
                  onChange={e => setI2iPrompt(e.target.value)}
                  onKeyDown={handleI2iKeyDown}
                  onFocus={() => setI2iFocused(true)}
                  onBlur={() => setI2iFocused(false)}
                  placeholder="Décrivez la transformation… (transformer en peinture aquarelle, changer le fond en forêt brumeuse)"
                  maxLength={500} rows={2}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, lineHeight: 1.5, resize: 'none', minHeight: 52, maxHeight: 200, overflowY: 'auto', fontFamily: 'inherit', padding: '8px 4px' }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <span style={{ width: 1, height: 22, background: 'var(--line)', display: 'inline-block' }} />
                  <button
                    type="button" onClick={handleGenerateI2i} disabled={!canGenerateI2i}
                    className={canGenerateI2i ? 'gen-btn-active btn-bounce' : ''}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7,
                      padding: '9px 16px', borderRadius: 9,
                      fontSize: 13, fontWeight: 600,
                      cursor: canGenerateI2i ? 'pointer' : 'not-allowed',
                      transition: 'all 0.2s', whiteSpace: 'nowrap', border: 'none',
                      ...(canGenerateI2i
                        ? { background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.18)' }
                        : { background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.08)' }
                      ),
                    }}
                  >
                    {i2iLoading ? <Loader2 className="animate-spin" style={{ width: 14, height: 14 }} /> : <RefreshCw style={{ width: 14, height: 14 }} />}
                    {i2iLoading ? 'En cours…' : 'Transformer'}
                    {!i2iLoading && canGenerateI2i && (
                      <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 5px', borderRadius: 4, background: 'rgba(255,255,255,0.18)', fontFamily: 'var(--font-mono)' }}>⌘↵</span>
                    )}
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px' }}>
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>⌘ + Entrée pour transformer · {i2iCreditCost} crédit{i2iCreditCost > 1 ? 's' : ''}</span>
                {i2iPrompt.length > 0 && (
                  <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{i2iPrompt.length}/500</span>
                )}
              </div>
            </div>
          )}

          {/* TEXT-TO-IMAGE */}
          {activeTab === 'tti' && (
            <div className="tab-slide-in">
              <div style={{
                display: 'flex', alignItems: 'flex-end', gap: 10,
                padding: '10px 10px 10px 14px',
                background: 'var(--bg-panel)',
                borderRadius: 12,
                borderWidth: 1, borderStyle: 'solid', borderColor: imgFocused ? 'rgba(168,85,247,0.50)' : 'var(--line-strong)',
                boxShadow: '0 4px 24px -8px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)',
                transition: 'border-color 160ms',
              }}>
                <span style={{
                  width: 28, height: 28, borderRadius: 7,
                  display: 'grid', placeItems: 'center',
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(232,121,249,0.12))',
                  color: 'var(--accent-bright)', flexShrink: 0, marginBottom: 4,
                }}>
                  <ImageIcon style={{ width: 13, height: 13 }} />
                </span>
                <textarea
                  ref={imagePromptRef}
                  value={imagePrompt}
                  onChange={e => setImagePrompt(e.target.value)}
                  onKeyDown={handleImageKeyDown}
                  onFocus={() => setImgFocused(true)}
                  onBlur={() => setImgFocused(false)}
                  placeholder="Décrivez votre image en détail… (un portrait cinématique, lumière dorée au coucher du soleil)"
                  maxLength={500} rows={2}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, lineHeight: 1.5, resize: 'none', minHeight: 52, maxHeight: 200, overflowY: 'auto', fontFamily: 'inherit', padding: '8px 4px' }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <span style={{ width: 1, height: 22, background: 'var(--line)', display: 'inline-block' }} />
                  <button
                    type="button" onClick={handleGenerateImage} disabled={!canGenerateImage}
                    className={canGenerateImage ? 'gen-btn-active btn-bounce' : ''}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7,
                      padding: '9px 16px', borderRadius: 9,
                      fontSize: 13, fontWeight: 600,
                      cursor: canGenerateImage ? 'pointer' : 'not-allowed',
                      transition: 'all 0.2s', whiteSpace: 'nowrap', border: 'none',
                      ...(canGenerateImage
                        ? { background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.18)' }
                        : { background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.08)' }
                      ),
                    }}
                  >
                    {imageLoading ? <Loader2 className="animate-spin" style={{ width: 14, height: 14 }} /> : <Sparkles style={{ width: 14, height: 14 }} />}
                    {imageLoading ? 'En cours…' : 'Générer'}
                    {!imageLoading && canGenerateImage && (
                      <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 5px', borderRadius: 4, background: 'rgba(255,255,255,0.18)', fontFamily: 'var(--font-mono)' }}>⌘↵</span>
                    )}
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, padding: '0 4px' }}>
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>⌘ + Entrée pour générer</span>
                {imagePrompt.length > 0 && (
                  <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{imagePrompt.length}/500</span>
                )}
              </div>
            </div>
          )}

          {/* TEXT-TO-VIDEO */}
          {activeTab === 'ttv' && (
            <div className="tab-slide-in">
              <div style={{
                display: 'flex', alignItems: 'flex-end', gap: 10,
                padding: '10px 10px 10px 14px',
                background: 'var(--bg-panel)',
                borderRadius: 12,
                borderWidth: 1, borderStyle: 'solid', borderColor: promptFocused ? 'rgba(168,85,247,0.50)' : 'var(--line-strong)',
                boxShadow: '0 4px 24px -8px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)',
                transition: 'border-color 160ms',
              }}>
                <span style={{
                  width: 28, height: 28, borderRadius: 7,
                  display: 'grid', placeItems: 'center',
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(232,121,249,0.12))',
                  color: 'var(--accent-bright)', flexShrink: 0, marginBottom: 4,
                }}>
                  <Sparkles style={{ width: 13, height: 13 }} />
                </span>
                <textarea
                  ref={textareaRef}
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setPromptFocused(true)}
                  onBlur={() => setPromptFocused(false)}
                  placeholder="Décrivez votre vidéo en détail… (un lion blanc qui marche dans une forêt brumeuse)"
                  maxLength={500} rows={2}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, lineHeight: 1.5, resize: 'none', minHeight: 52, maxHeight: 200, overflowY: 'auto', fontFamily: 'inherit', padding: '8px 4px' }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <span style={{ width: 1, height: 22, background: 'var(--line)', display: 'inline-block' }} />
                  <button
                    type="button" onClick={handleGenerate} disabled={!canGenerate}
                    className={canGenerate ? 'gen-btn-active btn-bounce' : ''}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7,
                      padding: '9px 16px', borderRadius: 9,
                      fontSize: 13, fontWeight: 600,
                      cursor: canGenerate ? 'pointer' : 'not-allowed',
                      transition: 'all 0.2s', whiteSpace: 'nowrap', border: 'none',
                      ...(canGenerate
                        ? { background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.18)' }
                        : { background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.08)' }
                      ),
                    }}
                  >
                    {loading ? <Loader2 className="animate-spin" style={{ width: 14, height: 14 }} /> : <Zap style={{ width: 14, height: 14 }} fill="currentColor" />}
                    {loading ? 'En cours…' : 'Générer'}
                    {!loading && canGenerate && (
                      <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 5px', borderRadius: 4, background: 'rgba(255,255,255,0.18)', fontFamily: 'var(--font-mono)' }}>⌘↵</span>
                    )}
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, padding: '0 4px' }}>
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>⌘ + Entrée pour générer</span>
                {prompt.length > 0 && (
                  <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{prompt.length}/500</span>
                )}
              </div>
            </div>
          )}

          {/* PRODUCT SHOT */}
          {activeTab === 'product' && (
            <div className="tab-slide-in" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ flex: '0 0 auto', minWidth: 190 }}>
                  <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: 7 }}>
                    Image produit <span style={{ color: '#f87171' }}>*</span>
                  </p>
                  <ImageUpload value={imageUrl} onChange={setImageUrl} />
                </div>
                <div style={{ flex: 1, minWidth: 240 }}>
                  <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: 7 }}>Mouvement</p>
                  <div style={{ display: 'flex', gap: 7 }}>
                    {MOTION_OPTIONS.map((opt, i) => {
                      const MotionIcon = opt.icon;
                      const active = motionType === opt.id;
                      return (
                        <button key={opt.id} onClick={() => setMotionType(opt.id)}
                          className="motion-card-in"
                          style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, padding: '11px 6px', borderRadius: 10, cursor: 'pointer', borderWidth: 2, borderStyle: 'solid', borderColor: active ? 'rgba(232,121,249,0.55)' : 'var(--line)', background: active ? 'rgba(168,85,247,0.15)' : 'var(--bg-card)', transition: 'all 0.18s', animationDelay: `${i * 0.06}s`, boxShadow: active ? '0 0 16px rgba(168,85,247,0.2)' : 'none' }}>
                          <div style={{ width: 30, height: 30, borderRadius: 8, background: active ? 'rgba(168,85,247,0.2)' : 'rgba(168,85,247,0.08)', borderWidth: 1, borderStyle: 'solid', borderColor: active ? 'rgba(232,121,249,0.4)' : 'rgba(168,85,247,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MotionIcon style={{ width: 14, height: 14, color: active ? '#E879F9' : 'var(--text-muted)' }} />
                          </div>
                          <span style={{ fontSize: 10, fontWeight: 700, color: active ? '#e9d5ff' : 'var(--text-muted)', textAlign: 'center' }}>{opt.label}</span>
                          <span style={{ fontSize: 9, color: 'var(--text-muted)', textAlign: 'center' }}>{opt.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, background: 'var(--bg-panel)', borderWidth: 1, borderStyle: 'solid', borderColor: promptFocused ? 'rgba(168,85,247,0.50)' : 'var(--line-strong)', borderRadius: 12, padding: '10px 14px', transition: 'border-color 0.2s' }}>
                <textarea ref={productContextRef} value={productContext} onChange={e => setProductContext(e.target.value)} onKeyDown={handleKeyDown}
                  onFocus={() => setPromptFocused(true)} onBlur={() => setPromptFocused(false)}
                  placeholder="Contexte optionnel : fond, style pub, ambiance…" maxLength={300} rows={1}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 13, lineHeight: 1.6, resize: 'none', maxHeight: 80, overflowY: 'auto', fontFamily: 'inherit', padding: 0 }} />
                <button type="button" onClick={handleGenerate} disabled={!canGenerate}
                  className={canGenerate ? 'gen-btn-active btn-bounce' : ''}
                  style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 9, flexShrink: 0, fontSize: 13, fontWeight: 600, cursor: canGenerate ? 'pointer' : 'not-allowed', transition: 'all 0.2s', whiteSpace: 'nowrap', border: 'none', ...(canGenerate ? { background: 'linear-gradient(135deg, #A855F7, #E879F9)', color: '#fff', boxShadow: '0 6px 18px -6px rgba(168,85,247,0.55)' } : { background: 'rgba(168,85,247,0.06)', color: 'var(--text-muted)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(168,85,247,0.08)' }) }}>
                  {loading ? <Loader2 className="animate-spin" style={{ width: 14, height: 14 }} /> : <Package style={{ width: 14, height: 14 }} />}
                  {loading ? 'En cours…' : 'Générer'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense>
      <StudioInner />
    </Suspense>
  );
}
