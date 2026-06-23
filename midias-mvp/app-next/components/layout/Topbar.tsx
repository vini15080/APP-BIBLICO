'use client';

import { ChevronDown } from 'lucide-react';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { FontSizeToggle } from '@/components/shared/FontSizeToggle';

export function Topbar() {
  return (
    <header
      className="flex items-center gap-3.5 px-7 py-4 sticky top-0 z-50 border-b"
      style={{
        background: 'rgba(8,8,11,.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Church switcher */}
      <button
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border cursor-pointer min-h-[44px] transition-all duration-150"
        style={{
          borderColor: 'var(--color-border)',
          background: 'transparent',
          transition: 'all 150ms var(--ease-out)',
        }}
        aria-label="Trocar de igreja"
      >
        <span
          className="w-[26px] h-[26px] rounded-lg grid place-items-center text-sm flex-none"
          style={{ background: 'linear-gradient(140deg, #2a2440, #15151c)' }}
          role="img"
          aria-label="ícone da igreja"
        >
          ⛪
        </span>
        <b className="text-[13px] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          Igreja Presbiteriana Bethaville
        </b>
        <ChevronDown size={14} strokeWidth={2} style={{ color: 'var(--color-text-secondary)' }} />
      </button>

      {/* Plan status */}
      <div
        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border min-h-[36px]"
        style={{
          color: 'var(--color-text-secondary)',
          borderColor: 'var(--color-border)',
        }}
      >
        <span
          className="w-[7px] h-[7px] rounded-full flex-none"
          style={{ background: 'var(--color-success)', boxShadow: '0 0 8px var(--color-success)' }}
        />
        Plano Pro · ativo
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Accessibility toggles */}
      <div className="flex items-center gap-2">
        <FontSizeToggle />
        <ThemeToggle />
      </div>

      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full grid place-items-center text-[13px] font-semibold flex-none text-white"
        style={{ background: 'linear-gradient(140deg, var(--color-accent), var(--color-indigo))' }}
        aria-label="Menu do usuário"
        role="button"
        tabIndex={0}
      >
        M
      </div>
    </header>
  );
}
