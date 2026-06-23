'use client';

import { Sparkles, LayoutGrid, BookOpen, FileText, Calendar, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_MAIN = [
  { href: '/studio',  icon: Sparkles,    label: 'Estúdio de conteúdo', tag: undefined },
  { href: '/banner',  icon: LayoutGrid,  label: 'Banner do pregador',  tag: 'NOVO' as const },
];

const NAV_SUPPORT = [
  { href: '/library',  icon: BookOpen,   label: 'Biblioteca teológica' },
  { href: '/notes',    icon: FileText,   label: 'Notas do pregador' },
  { href: '/schedule', icon: Calendar,   label: 'Agenda' },
  { href: '/settings', icon: Settings,   label: 'Configurações' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden md:flex flex-col w-[248px] min-h-screen border-r sticky top-0 h-screen px-4 py-[22px] gap-1.5"
      style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-muted)' }}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-2 pb-5">
        <div
          className="w-[34px] h-[34px] rounded-[11px] grid place-items-center text-white font-bold text-base flex-none"
          style={{
            fontFamily: 'var(--font-fraunces), Georgia, serif',
            background: 'linear-gradient(150deg, var(--color-accent), var(--color-indigo))',
            boxShadow: '0 6px 22px -6px rgba(139,92,246,.70)',
          }}
        >
          e
        </div>
        <div>
          <span className="block font-semibold text-[14px] tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
            Estúdio
          </span>
          <span className="block text-[11px]" style={{ color: 'var(--color-text-secondary)' }}>
            Igreja Bethaville
          </span>
        </div>
      </div>

      {/* Nav principal */}
      <span className="text-[10.5px] uppercase tracking-[.14em] px-2.5 py-1" style={{ color: '#6f6f7a' }}>
        Criar
      </span>

      {NAV_MAIN.map(({ href, icon: Icon, label, tag }) => {
        const isActive = pathname === href || pathname.startsWith(href + '/');
        return (
          <Link
            key={href}
            href={href}
            className="relative flex items-center gap-[11px] px-3 py-[9px] rounded-xl text-sm font-medium transition-all duration-[180ms] min-h-[44px]"
            style={{
              color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              background: isActive
                ? 'linear-gradient(100deg, rgba(139,92,246,.18), rgba(99,102,241,.06))'
                : 'transparent',
              border: `1px solid ${isActive ? 'rgba(139,92,246,.35)' : 'transparent'}`,
            }}
          >
            {isActive && (
              <span
                className="absolute left-0 w-[3px] h-5 rounded-full"
                style={{ background: 'var(--color-accent)', boxShadow: '0 0 12px var(--color-accent)', marginLeft: '-1px' }}
              />
            )}
            <Icon size={18} strokeWidth={1.7} style={{ flexShrink: 0 }} />
            <span className="flex-1">{label}</span>
            {tag && (
              <span
                className="text-[9.5px] font-bold tracking-[.06em] px-1.5 py-0.5 rounded-full"
                style={{
                  color: 'var(--color-gold-light)',
                  background: 'rgba(231,194,125,.12)',
                  border: '1px solid rgba(231,194,125,.25)',
                }}
              >
                {tag}
              </span>
            )}
          </Link>
        );
      })}

      {/* Nav apoio */}
      <span className="text-[10.5px] uppercase tracking-[.14em] px-2.5 py-1 mt-2" style={{ color: '#6f6f7a' }}>
        Apoio
      </span>

      {NAV_SUPPORT.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-[11px] px-3 py-[9px] rounded-xl text-sm font-medium transition-all duration-[180ms] min-h-[44px]"
            style={{
              color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              background: isActive ? 'rgba(255,255,255,.06)' : 'transparent',
              border: '1px solid transparent',
            }}
          >
            <Icon size={18} strokeWidth={1.7} style={{ flexShrink: 0 }} />
            {label}
          </Link>
        );
      })}

      {/* Upgrade card */}
      <div className="mt-auto rounded-2xl p-3.5" style={{
        background: 'linear-gradient(160deg, #16121f, #0f0f16)',
        border: '1px solid var(--color-border)',
      }}>
        <p className="text-[12.5px] mb-2.5 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          Você usou <strong style={{ color: 'var(--color-gold-light)' }}>12 de 30</strong> gerações este mês.
        </p>
        <div className="w-full rounded-full h-1.5 mb-3" style={{ background: 'var(--color-border)' }}>
          <div className="h-full rounded-full" style={{ width: '40%', background: 'var(--color-accent)' }} />
        </div>
        <Link
          href="/settings/plan"
          className="block text-center text-[12.5px] font-semibold rounded-[10px] py-2"
          style={{
            color: '#0c0c10',
            background: 'linear-gradient(100deg, var(--color-gold), var(--color-gold-light))',
          }}
        >
          Ver plano Church+
        </Link>
      </div>
    </aside>
  );
}
