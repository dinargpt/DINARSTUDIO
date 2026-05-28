'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Generation } from '@/types';
import { formatDateTime, daysUntilExpiry } from '@/lib/utils';
import { Download, Trash2, RefreshCw, Clock, Loader2, CheckCircle2, XCircle, Video } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const statusConfig = {
  pending: { label: 'En attente', color: 'bg-yellow-500/20 text-yellow-300', icon: Clock },
  processing: { label: 'En cours', color: 'bg-blue-500/20 text-blue-300', icon: Loader2 },
  completed: { label: 'Terminé', color: 'bg-green-500/20 text-green-300', icon: CheckCircle2 },
  failed: { label: 'Échec', color: 'bg-red-500/20 text-red-300', icon: XCircle },
};

export function VideoGallery() {
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchGenerations = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('generations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setGenerations(data as Generation[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchGenerations();

    // Realtime subscription for status updates
    const supabase = createClient();
    const channel = supabase
      .channel('generations-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'generations' },
        () => {
          fetchGenerations();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchGenerations]);

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer cette vidéo définitivement ?')) return;

    const supabase = createClient();
    const { error } = await supabase
      .from('generations')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Erreur lors de la suppression');
    } else {
      toast.success('Vidéo supprimée');
      setGenerations((prev) => prev.filter((g) => g.id !== id));
    }
  };

  const handleDownload = async (url: string, id: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `dinarstudio-${id.slice(0, 8)}.mp4`;
      a.click();
      URL.revokeObjectURL(blobUrl);
    } catch {
      toast.error('Erreur lors du téléchargement');
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-2xl bg-[var(--bg-card)]" />
        ))}
      </div>
    );
  }

  if (generations.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 rounded-2xl bg-[var(--bg-card)] flex items-center justify-center mx-auto mb-4">
          <Video className="w-8 h-8 text-white/20" />
        </div>
        <h3 className="text-[var(--text-dim)] font-medium mb-2">Aucune vidéo générée</h3>
        <p className="text-[var(--text-muted)] text-sm">Vos vidéos apparaîtront ici</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {generations.map((gen) => {
        const status = statusConfig[gen.status];
        const StatusIcon = status.icon;
        const daysLeft = daysUntilExpiry(gen.expires_at);
        const isExpiringSoon = daysLeft <= 7;

        return (
          <div
            key={gen.id}
            className="group rounded-2xl border border-[var(--line)] bg-[var(--bg-card)] overflow-hidden"
          >
            {/* Video / Thumbnail */}
            <div className="relative aspect-[9/16] max-h-64" style={{ background: 'linear-gradient(160deg, rgba(168,85,247,0.10) 0%, var(--bg-base) 100%)' }}>
              {gen.status === 'completed' && gen.video_url ? (
                <video
                  src={gen.video_url}
                  className="absolute inset-0 w-full h-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2',
                      gen.status === 'processing' ? 'bg-blue-500/20' : 'bg-[var(--bg-card)]'
                    )}>
                      <StatusIcon className={cn(
                        'w-6 h-6',
                        gen.status === 'processing' ? 'animate-spin text-blue-400' : 'text-white/30'
                      )} />
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{status.label}</p>
                  </div>
                </div>
              )}

              {/* Duration badge */}
              <div className="absolute top-2 left-2">
                <Badge className="bg-black/60 text-white/80 border-0 text-xs">
                  {gen.duration}s
                </Badge>
              </div>

              {/* Status badge */}
              <div className="absolute top-2 right-2">
                <span className={cn('inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full', status.color)}>
                  <StatusIcon className={cn('w-3 h-3', gen.status === 'processing' && 'animate-spin')} />
                  {status.label}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <p className="text-sm text-[var(--text)] line-clamp-2 mb-3">
                {gen.prompt}
              </p>

              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-3">
                <span>{formatDateTime(gen.created_at)}</span>
                {isExpiringSoon && (
                  <span className="text-orange-400">
                    Expire dans {daysLeft}j
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                {gen.status === 'completed' && gen.video_url && (
                  <button
                    onClick={() => handleDownload(gen.video_url!, gen.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-[var(--line)] py-1.5 text-xs text-[var(--text-dim)] hover:text-white hover:border-white/20 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Télécharger
                  </button>
                )}
                {gen.status === 'failed' && (
                  <button
                    onClick={() => toast('Régénération bientôt disponible', { icon: 'ℹ️' })}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-[var(--line)] py-1.5 text-xs text-[var(--text-dim)] hover:text-white transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Réessayer
                  </button>
                )}
                <button
                  onClick={() => handleDelete(gen.id)}
                  className="flex items-center justify-center rounded-lg border border-[var(--line)] p-1.5 text-[var(--text-muted)] hover:text-red-400 hover:border-red-500/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
