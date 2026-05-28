'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { CreditBadge } from './credit-badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, LogOut, Zap, LayoutGrid } from 'lucide-react';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const router   = useRouter();
  const pathname = usePathname();
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user?.email) setUserEmail(user.email);
    });
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success('Déconnecté avec succès');
    router.push('/');
  };

  const initials = userEmail ? userEmail.slice(0, 2).toUpperCase() : 'DS';

  const navItems = [
    { href: '/app/generate', label: 'Générer',  icon: Zap },
    { href: '/app/gallery',  label: 'Galerie',  icon: LayoutGrid },
  ];

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{
        height: 56,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px 0 14px',
        background: 'rgba(15,15,20,0.65)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
        position: 'relative',
        zIndex: 5,
      }}
    >
      {/* ── Left : logo + nav tabs ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <Link href="/" className="flex items-center group" style={{ gap: 9 }}>
          <div
            className="transition-all group-hover:scale-105"
            style={{
              width: 30, height: 30, borderRadius: 8,
              display: 'grid', placeItems: 'center',
              background: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(232,121,249,0.10))',
              border: '1px solid rgba(168,85,247,0.25)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 4 L20 12 L4 20 L8 12 Z" fill="url(#hLg)" />
              <defs>
                <linearGradient id="hLg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#E879F9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="hidden sm:block" style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em', color: 'var(--text)' }}>
            Dinar<span style={{ color: 'var(--accent-bright)' }}>Studio</span>
          </span>
        </Link>

        {/* Nav tabs in pill container — matches reference */}
        <nav
          className="hidden md:flex"
          style={{
            display: 'flex', gap: 4, padding: 3,
            background: 'var(--bg-sidebar)',
            borderRadius: 10,
            border: '1px solid var(--line)',
          }}
        >
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '7px 14px',
                  borderRadius: 7,
                  fontSize: 12.5, fontWeight: 500,
                  color: active ? 'var(--text)' : 'var(--text-dim)',
                  background: active
                    ? 'linear-gradient(180deg, rgba(168,85,247,0.18), rgba(168,85,247,0.10))'
                    : 'transparent',
                  boxShadow: active ? 'inset 0 0 0 1px rgba(168,85,247,0.25)' : 'none',
                  transition: 'background 120ms, color 120ms',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = 'var(--text)';
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = 'var(--text-dim)';
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* ── Right : credits + avatar ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Credits pill */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '5px 10px 5px 6px',
          borderRadius: 999,
          background: 'var(--bg-panel)',
          border: '1px solid var(--line)',
        }}>
          <span style={{
            width: 22, height: 22, borderRadius: '50%',
            display: 'grid', placeItems: 'center',
            background: 'linear-gradient(135deg, #A855F7, #E879F9)',
            color: '#fff', flexShrink: 0,
          }}>
            <Zap className="w-3 h-3" />
          </span>
          <CreditBadge compact />
        </div>

        {/* Avatar + dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none">
            <Avatar
              className="cursor-pointer transition-all"
              style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, #3a3a52, #1f1f2e)',
                border: '1px solid var(--line-strong)',
                boxShadow: '0 0 0 2px transparent',
                transition: 'box-shadow 120ms',
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLSpanElement>) =>
                (e.currentTarget.style.boxShadow = '0 0 0 2px rgba(168,85,247,0.5)')
              }
              onMouseLeave={(e: React.MouseEvent<HTMLSpanElement>) =>
                (e.currentTarget.style.boxShadow = '0 0 0 2px transparent')
              }
            >
              <AvatarFallback
                style={{
                  fontSize: 11, fontWeight: 600,
                  background: 'transparent',
                  color: 'var(--text)',
                }}
              >
                {initials}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-52"
            style={{ background: 'var(--bg-panel)', border: '1px solid var(--line-strong)' }}
          >
            <div className="px-3 py-2">
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                {userEmail}
              </p>
            </div>
            <DropdownMenuSeparator style={{ background: 'var(--line)' }} />
            <DropdownMenuItem
              className="cursor-pointer"
              style={{ color: 'var(--text-dim)' }}
              onClick={() => router.push('/app/account')}
            >
              <User className="w-4 h-4 mr-2" />
              Mon compte
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              style={{ color: 'var(--text-dim)' }}
              onClick={() => router.push('/app/gallery')}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              Mes vidéos
            </DropdownMenuItem>
            <DropdownMenuSeparator style={{ background: 'var(--line)' }} />
            <DropdownMenuItem
              onClick={handleSignOut}
              className="cursor-pointer"
              style={{ color: '#f87171' }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
