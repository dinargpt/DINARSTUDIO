'use client';

import { useRef, useState, useCallback } from 'react';
import { ImageIcon, X, Link2, Upload, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [urlInput,  setUrlInput]  = useState('');
  const [showUrl,   setShowUrl]   = useState(false);
  const [dragging,  setDragging]  = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFile = useCallback(async (file: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      toast.error('Format non supporté. Utilisez JPG, PNG ou WebP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Fichier trop volumineux. Maximum 5 Mo.');
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res  = await fetch('/api/upload-image', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur upload');
      onChange(data.url);
      toast.success('Image uploadée');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erreur upload');
    } finally {
      setUploading(false);
    }
  }, [onChange]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = '';
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }, [uploadFile]);

  const handleUrlSubmit = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    try { new URL(trimmed); } catch { toast.error('URL invalide'); return; }
    onChange(trimmed);
    setUrlInput('');
    setShowUrl(false);
  };

  const clear = () => {
    onChange('');
    setUrlInput('');
    setShowUrl(false);
  };

  /* ── Preview if image is set ── */
  if (value) {
    return (
      <div
        style={{
          borderRadius: 10,
          border: '1px solid rgba(124,58,237,0.25)',
          background: 'rgba(124,58,237,0.05)',
          padding: '8px 10px',
          display: 'flex', alignItems: 'center', gap: 10,
        }}
      >
        {/* Thumbnail */}
        <div style={{ width: 52, height: 52, borderRadius: 7, overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(124,58,237,0.2)', background: '#0a0a12' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Image de départ" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Label */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
            <ImageIcon style={{ width: 11, height: 11, color: '#A855F7', flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: '#A855F7' }}>Image de départ</span>
            <span style={{ fontSize: 10, color: 'rgba(240,240,255,0.3)', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 4, padding: '1px 5px' }}>×2 crédits</span>
          </div>
          <p style={{ fontSize: 10, color: 'rgba(240,240,255,0.3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {value.startsWith('blob:') || value.length < 60 ? value : value.slice(0, 55) + '…'}
          </p>
        </div>

        {/* Remove */}
        <button
          onClick={clear}
          style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid rgba(239,68,68,0.25)', background: 'rgba(239,68,68,0.08)', color: '#f87171', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
          title="Supprimer l'image"
        >
          <X style={{ width: 12, height: 12 }} />
        </button>
      </div>
    );
  }

  /* ── Empty state ── */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {/* Drop zone */}
      <div
        onClick={() => !uploading && inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          borderRadius: 10,
          border: `1px dashed ${dragging ? 'rgba(168,85,247,0.6)' : 'rgba(124,58,237,0.2)'}`,
          background: dragging ? 'rgba(124,58,237,0.08)' : 'rgba(124,58,237,0.03)',
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', gap: 10,
          cursor: uploading ? 'wait' : 'pointer',
          transition: 'all 0.2s',
        }}
      >
        <div style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {uploading
            ? <Loader2 style={{ width: 15, height: 15, color: '#A855F7' }} className="animate-spin" />
            : <Upload style={{ width: 15, height: 15, color: '#7C3AED' }} />
          }
        </div>
        <div>
          <p style={{ fontSize: 12, fontWeight: 500, color: 'rgba(240,240,255,0.6)', marginBottom: 1 }}>
            {uploading ? 'Upload en cours…' : 'Image de départ (optionnel)'}
          </p>
          <p style={{ fontSize: 10, color: 'rgba(240,240,255,0.25)' }}>
            Cliquez ou glissez · JPG, PNG, WebP · Max 5 Mo · <span style={{ color: 'rgba(239,68,68,0.6)' }}>×2 crédits</span>
          </p>
        </div>
      </div>

      {/* URL input toggle */}
      {!showUrl ? (
        <button
          onClick={() => setShowUrl(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', cursor: 'pointer', padding: '2px 0' }}
        >
          <Link2 style={{ width: 10, height: 10, color: 'rgba(168,85,247,0.5)' }} />
          <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)', textDecoration: 'underline', textDecorationStyle: 'dotted' }}>
            Coller une URL d&apos;image
          </span>
        </button>
      ) : (
        <div style={{ display: 'flex', gap: 5 }}>
          <input
            autoFocus
            type="url"
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleUrlSubmit(); if (e.key === 'Escape') setShowUrl(false); }}
            placeholder="https://…"
            style={{
              flex: 1, borderRadius: 7, border: '1px solid rgba(124,58,237,0.2)',
              background: 'rgba(124,58,237,0.05)', color: '#f0f0ff',
              fontSize: 12, padding: '5px 9px', outline: 'none',
            }}
          />
          <button
            onClick={handleUrlSubmit}
            style={{ borderRadius: 7, border: '1px solid rgba(124,58,237,0.3)', background: 'rgba(124,58,237,0.12)', color: '#A855F7', fontSize: 12, fontWeight: 600, padding: '5px 10px', cursor: 'pointer' }}
          >
            OK
          </button>
          <button
            onClick={() => setShowUrl(false)}
            style={{ borderRadius: 7, border: '1px solid rgba(124,58,237,0.1)', background: 'transparent', color: 'rgba(240,240,255,0.3)', padding: '5px 8px', cursor: 'pointer' }}
          >
            <X style={{ width: 12, height: 12 }} />
          </button>
        </div>
      )}

      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" style={{ display: 'none' }} onChange={handleFile} />
    </div>
  );
}
