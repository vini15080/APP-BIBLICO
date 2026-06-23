'use client';

import { Sparkles, LayoutGrid, BookOpen, Calendar } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/studio',   icon: Sparkles,    label: 'Estúdio' },
  { href: '/banner',   icon: LayoutGrid,  label: 'Banner' },
  { href: '/library',  icon: BookOpen,    label: 'Biblioteca' },
  { href: '/schedule', icon: Calendar,    label: 'Agenda' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-center border-t"
      style={{
        background: 'rgba(8,8,11,.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderColor: 'var(--color-border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
      aria-label="Navegação principal"
    >
      {NAV.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href || pathname.startsWith(href + '/');
        return (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center justify-center gap-1 min-h-[56px] transition-all duration-150"
            style={{
              color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              transition: 'color 150ms var(--ease-out)',
            }}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={isActive ? 2 : 1.7} />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
