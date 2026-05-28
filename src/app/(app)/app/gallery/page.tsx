import { AppHeader } from '@/components/app-header';
import { VideoGallery } from '@/components/video-gallery';
import { LayoutGrid } from 'lucide-react';

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <AppHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <LayoutGrid className="w-5 h-5 text-[#7C3AED]" />
            <h1 className="text-2xl font-bold text-[var(--text)]">Ma galerie</h1>
          </div>
          <p className="text-[var(--text-dim)] text-sm">
            Vos vidéos générées sont conservées pendant 30 jours
          </p>
        </div>

        <VideoGallery />
      </main>
    </div>
  );
}

