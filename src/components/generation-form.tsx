'use client';

import { useState } from 'react';
import { Zap, Clock, Loader2, Sparkles, Monitor, Smartphone, Square } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { STYLES, DURATIONS, QUALITIES, FORMATS } from '@/lib/constants';
import { getCreditCostVideo } from '@/config/credit-costs';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { Generation } from '@/types';

interface GenerationFormProps {
  onGenerationStart?: (generation: Generation) => void;
  initialPrompt?: string;
}

const FORMAT_ICONS = {
  '9:16':  <Smartphone className="w-3.5 h-3.5" />,
  '16:9':  <Monitor    className="w-3.5 h-3.5" />,
  '1:1':   <Square     className="w-3.5 h-3.5" />,
};

const pillActive = {
  border: '1px solid rgba(124,58,237,0.5)',
  background: 'rgba(124,58,237,0.15)',
  color: '#A855F7',
};
const pillIdle = {
  border: '1px solid rgba(124,58,237,0.1)',
  background: 'rgba(14,14,20,0.8)',
  color: 'rgba(240,240,255,0.5)',
};

export function GenerationForm({ onGenerationStart, initialPrompt = '' }: GenerationFormProps) {
  const [prompt,   setPrompt]   = useState(initialPrompt);
  const [style,    setStyle]    = useState<string>('');
  const [duration, setDuration] = useState<5 | 10 | 15 | 20>(5);
  const [quality,  setQuality]  = useState<'standard' | 'pro'>('standard');
  const [format,   setFormat]   = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const [loading,  setLoading]  = useState(false);

  const creditCost = getCreditCostVideo(quality, duration);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) { toast.error('Veuillez entrer une description de votre vidéo'); return; }
    if (prompt.trim().length < 10) { toast.error('La description doit faire au moins 10 caractères'); return; }

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim(), style: style || undefined, duration, format, quality }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erreur lors de la génération');
      toast.success('Génération démarrée ! Votre vidéo sera prête dans ~60 secondes.');
      if (onGenerationStart && data.generation) onGenerationStart(data.generation);
      setPrompt('');
      setStyle('');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Erreur lors de la génération');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Prompt */}
      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: 'rgba(240,240,255,0.7)' }}>
          Description de votre vidéo
        </label>
        <div className="relative">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Décrivez votre vidéo… Ex: Un produit cosmétique algérien naturel sur fond désert du Sahara, lumière dorée du coucher de soleil, cinématique et luxueux"
            className="min-h-[130px] resize-none text-sm transition-all"
            style={{
              background: 'rgba(5,5,8,0.7)',
              border: '1px solid rgba(124,58,237,0.15)',
              color: '#f0f0ff',
              outline: 'none',
            }}
            onFocus={(e) => (e.currentTarget.style.border = '1px solid rgba(124,58,237,0.45)')}
            onBlur={(e)  => (e.currentTarget.style.border = '1px solid rgba(124,58,237,0.15)')}
            maxLength={500}
          />
        </div>
        <div className="mt-1.5 flex justify-between">
          <span className="text-xs" style={{ color: 'rgba(240,240,255,0.25)' }}>Minimum 10 caractères</span>
          <span className="text-xs" style={{ color: prompt.length > 450 ? '#A855F7' : 'rgba(240,240,255,0.25)' }}>
            {prompt.length}/500
          </span>
        </div>
      </div>

      {/* Style */}
      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: 'rgba(240,240,255,0.7)' }}>
          Style <span className="font-normal text-xs" style={{ color: 'rgba(240,240,255,0.3)' }}>(optionnel)</span>
        </label>
        <Select value={style || undefined} onValueChange={(v) => setStyle(v || '')}>
          <SelectTrigger
            className="w-full text-sm"
            style={{
              background: 'rgba(5,5,8,0.7)',
              border: '1px solid rgba(124,58,237,0.15)',
              color: style ? '#f0f0ff' : 'rgba(240,240,255,0.4)',
            }}
          >
            <SelectValue placeholder="Choisir un style" />
          </SelectTrigger>
          <SelectContent style={{ background: '#0e0e14', border: '1px solid rgba(124,58,237,0.2)' }}>
            {STYLES.map((s) => (
              <SelectItem
                key={s.value}
                value={s.value}
                className="text-sm cursor-pointer"
                style={{ color: '#f0f0ff' }}
              >
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Durée + Qualité */}
      <div className="grid grid-cols-2 gap-4">

        {/* Durée */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-semibold mb-2" style={{ color: 'rgba(240,240,255,0.7)' }}>
            <Clock className="w-3.5 h-3.5" style={{ color: '#7C3AED' }} /> Durée
          </label>
          <div className="flex gap-2">
            {DURATIONS.map((d) => {
              const active = duration === d.value;
              return (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDuration(d.value as 5 | 10 | 15 | 20)}
                  className="flex-1 flex flex-col items-center justify-center rounded-xl py-3 text-sm font-semibold transition-all"
                  style={active ? pillActive : pillIdle}
                >
                  <span className="font-bold">{d.label}</span>
                  <span className="text-[10px] opacity-60 mt-0.5">{d.description}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Qualité */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-semibold mb-2" style={{ color: 'rgba(240,240,255,0.7)' }}>
            <Sparkles className="w-3.5 h-3.5" style={{ color: '#7C3AED' }} /> Qualité
          </label>
          <div className="flex gap-2">
            {QUALITIES.map((q) => {
              const active = quality === q.value;
              return (
                <button
                  key={q.value}
                  type="button"
                  onClick={() => setQuality(q.value as 'standard' | 'pro')}
                  className="flex-1 flex flex-col items-center justify-center rounded-xl py-3 text-sm font-semibold transition-all"
                  style={active ? pillActive : pillIdle}
                >
                  <span className="font-bold">{q.label}</span>
                  <span className="text-[10px] opacity-60 mt-0.5">{q.description.split(' · ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Format */}
      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: 'rgba(240,240,255,0.7)' }}>
          Format
        </label>
        <div className="flex gap-2">
          {FORMATS.map((f) => {
            const active = format === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setFormat(f.value as '9:16' | '16:9' | '1:1')}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all"
                style={active ? pillActive : pillIdle}
              >
                {FORMAT_ICONS[f.value as keyof typeof FORMAT_ICONS]}
                <span>{f.label}</span>
                <span className="text-[10px] opacity-50 hidden sm:inline">
                  {f.description.split(' · ')[1]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between pt-2"
        style={{ borderTop: '1px solid rgba(124,58,237,0.1)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-sm" style={{ color: 'rgba(240,240,255,0.5)' }}>
            <Zap className="w-3.5 h-3.5" style={{ color: '#7C3AED' }} fill="#7C3AED" />
            Coût :{' '}
            <span className="font-bold ml-0.5" style={{ color: '#A855F7' }}>
              {creditCost} crédit{creditCost > 1 ? 's' : ''}
            </span>
          </div>
          {quality === 'pro' && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
              style={{
                background: 'rgba(124,58,237,0.2)',
                color: '#A855F7',
                border: '1px solid rgba(124,58,237,0.3)',
              }}
            >
              PRO
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className={cn(
            'inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-bold transition-all',
          )}
          style={
            loading || !prompt.trim()
              ? { background: 'rgba(124,58,237,0.2)', color: 'rgba(240,240,255,0.3)', cursor: 'not-allowed' }
              : {
                  background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #7C3AED 100%)',
                  backgroundSize: '200% auto',
                  animation: 'shimmer 3s linear infinite',
                  color: '#ffffff',
                  boxShadow: '0 0 24px rgba(124,58,237,0.4), 0 4px 16px rgba(0,0,0,0.4)',
                }
          }
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Génération...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" fill="currentColor" />
              Générer
            </>
          )}
        </button>
      </div>
    </form>
  );
}
