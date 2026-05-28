'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Preset } from '@/types';
import { PRESET_CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowUpRight } from 'lucide-react';

const categoryColors: Record<string, { bg: string; text: string }> = {
  pub:       { bg: 'rgba(59,130,246,0.15)',  text: '#93c5fd' },
  lifestyle: { bg: 'rgba(34,197,94,0.15)',   text: '#86efac' },
  anime:     { bg: 'rgba(124,58,237,0.2)',   text: '#c4b5fd' },
  cinema:    { bg: 'rgba(234,179,8,0.15)',   text: '#fde047' },
  food:      { bg: 'rgba(239,68,68,0.15)',   text: '#fca5a5' },
  voyage:    { bg: 'rgba(6,182,212,0.15)',   text: '#67e8f9' },
  concept:   { bg: 'rgba(236,72,153,0.15)',  text: '#f9a8d4' },
};

const categoryGradients: Record<string, string> = {
  pub:       'from-blue-950/60 to-blue-900/30',
  lifestyle: 'from-green-950/60 to-green-900/30',
  anime:     'from-violet-950/60 to-violet-900/30',
  cinema:    'from-yellow-950/60 to-amber-900/30',
  food:      'from-red-950/60 to-red-900/30',
  voyage:    'from-cyan-950/60 to-sky-900/30',
  concept:   'from-fuchsia-950/60 to-pink-900/30',
};

interface PresetGridProps {
  onSelectPreset?: (prompt: string) => void;
}

export function PresetGrid({ onSelectPreset }: PresetGridProps) {
  const [presets, setPresets]               = useState<Preset[]>([]);
  const [loading, setLoading]               = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    async function fetchPresets() {
      const supabase = createClient();
      const { data } = await supabase
        .from('presets').select('*').eq('is_active', true).order('sort_order');
      if (data) setPresets(data as Preset[]);
      setLoading(false);
    }
    fetchPresets();
  }, []);

  const filtered = activeCategory === 'all'
    ? presets
    : presets.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'rgba(240,240,255,0.3)' }}>
          Présets populaires
        </h3>
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList
            className="h-auto flex-wrap gap-1 p-1"
            style={{
              background: 'rgba(14,14,20,0.8)',
              border: '1px solid rgba(124,58,237,0.12)',
            }}
          >
            {PRESET_CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat.value}
                value={cat.value}
                className="text-xs px-3 py-1.5 rounded-md transition-all"
                style={{ color: 'rgba(240,240,255,0.45)' }}
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" style={{ background: 'rgba(124,58,237,0.04)' }} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filtered.map((preset) => {
            const colors = categoryColors[preset.category];
            return (
              <button
                key={preset.id}
                onClick={() => onSelectPreset?.(preset.prompt_template.replace('{subject}', ''))}
                className={cn(
                  'group relative rounded-xl overflow-hidden text-left transition-all hover:scale-[1.02] hover:-translate-y-0.5',
                )}
                style={{
                  border: '1px solid rgba(124,58,237,0.1)',
                  outline: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.border = '1px solid rgba(124,58,237,0.3)')}
                onMouseLeave={(e) => (e.currentTarget.style.border = '1px solid rgba(124,58,237,0.1)')}
              >
                <div className={cn(
                  'h-28 bg-gradient-to-br flex items-end p-3',
                  categoryGradients[preset.category] || 'from-gray-950/60 to-gray-900/30'
                )}>
                  <div className="w-full">
                    {colors && (
                      <span
                        className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full mb-1.5"
                        style={{ background: colors.bg, color: colors.text }}
                      >
                        {preset.category}
                      </span>
                    )}
                    <p className="text-xs font-medium truncate" style={{ color: '#f0f0ff' }}>
                      {preset.name_fr}
                    </p>
                  </div>
                </div>
                <div
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all rounded-full p-1"
                  style={{ background: 'rgba(124,58,237,0.3)' }}
                >
                  <ArrowUpRight className="w-3 h-3 text-white" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-8 text-sm" style={{ color: 'rgba(240,240,255,0.25)' }}>
          Aucun préset dans cette catégorie
        </div>
      )}
    </div>
  );
}
