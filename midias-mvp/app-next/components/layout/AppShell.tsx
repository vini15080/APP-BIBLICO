'use client';

import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { BottomNav } from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Shell compartilhado: Sidebar (desktop) + Topbar + BottomNav (mobile) + children.
 * Todas as páginas da aplicação devem usar este componente.
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <div
      className="relative z-10 flex min-h-screen"
      style={{ fontFamily: 'var(--font-ui)' }}
    >
      {/* Sidebar — desktop only */}
      <Sidebar />

      {/* Coluna principal */}
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar />
        <main className="flex-1">
          {children}
        </main>
      </div>

      {/* Bottom nav — mobile only */}
      <BottomNav />
    </div>
  );
}
