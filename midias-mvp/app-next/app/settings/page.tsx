'use client';

import { AppShell } from '@/components/layout/AppShell';
import { User, Building2, Bell, Shield, CreditCard, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const SETTINGS_GROUPS = [
  {
    label: 'Igreja',
    items: [
      { href: '/settings/brand-kit', icon: Building2, title: 'Brand Kit', desc: 'Nome, logo, tom de voz, paleta e hashtags padrão' },
      { href: '/settings/members',   icon: User,       title: 'Membros e papéis', desc: 'Gerencie quem tem acesso e qual permissão' },
    ],
  },
  {
    label: 'Conta',
    items: [
      { href: '/settings/plan',         icon: CreditCard, title: 'Plano e uso',         desc: '12 de 30 gerações usadas este mês · Plano Pro' },
      { href: '/settings/notifications', icon: Bell,       title: 'Notificações',        desc: 'Alertas de uso e novidades do produto' },
      { href: '/settings/security',      icon: Shield,     title: 'Segurança',           desc: 'Senha, sessões ativas e autenticação' },
    ],
  },
];

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="w-full max-w-[680px] mx-auto px-6 md:px-8 pt-9 pb-28 md:pb-16">

        {/* Header */}
        <div className="mb-8">
          <p
            className="text-[11.5px] uppercase tracking-[.12em] font-medium mb-3"
            style={{ color: 'var(--color-gold-light)' }}
          >
            ⚙️ Configurações
          </p>
          <h1
            className="text-[28px] font-semibold tracking-tight"
            style={{ fontFamily: 'var(--font-fraunces), Georgia, serif', color: 'var(--color-text-primary)' }}
          >
            Configurações
          </h1>
          <p className="mt-1 text-[14px]" style={{ color: 'var(--color-text-secondary)' }}>
            Gerencie sua igreja, equipe e plano de assinatura.
          </p>
        </div>

        {/* Groups */}
        {SETTINGS_GROUPS.map(group => (
          <div key={group.label} className="mb-7">
            <p
              className="text-[10.5px] uppercase tracking-[.14em] mb-3 px-1"
              style={{ color: '#6f6f7a' }}
            >
              {group.label}
            </p>
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
              {group.items.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-4 px-5 py-4 transition-colors duration-150 min-h-[64px]"
                  style={{
                    background: 'var(--color-bg-raised)',
                    borderBottom: i < group.items.length - 1 ? '1px solid var(--color-border)' : 'none',
                  }}
                >
                  <div
                    className="w-9 h-9 flex-none rounded-xl grid place-items-center"
                    style={{ background: 'rgba(139,92,246,.12)', border: '1px solid rgba(139,92,246,.20)' }}
                  >
                    <item.icon size={16} strokeWidth={1.8} style={{ color: 'var(--color-accent-hover)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      {item.title}
                    </p>
                    <p className="text-[12px] truncate" style={{ color: 'var(--color-text-secondary)' }}>
                      {item.desc}
                    </p>
                  </div>
                  <ChevronRight size={16} style={{ color: 'var(--color-text-secondary)', flexShrink: 0 }} />
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Version */}
        <p className="text-center text-[11.5px] mt-6" style={{ color: '#6f6f7a' }}>
          Estúdio de Conteúdo · v0.1.0 MVP
        </p>
      </div>
    </AppShell>
  );
}
