'use client';

import { useEffect, useState } from 'react';
import { Type } from 'lucide-react';

export function FontSizeToggle() {
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('readingMode') === 'true';
    setReading(stored);
    document.documentElement.classList.toggle('reading-mode', stored);
  }, []);

  function toggle() {
    const next = !reading;
    setReading(next);
    document.documentElement.classList.toggle('reading-mode', next);
    localStorage.setItem('readingMode', String(next));
  }

  return (
    <button
      onClick={toggle}
      aria-label={reading ? 'Desativar modo leitura' : 'Ativar modo leitura (fonte maior)'}
      title={reading ? 'Modo leitura ativo' : 'Modo leitura'}
      className="flex items-center justify-center w-11 h-11 rounded-xl border transition-all duration-150"
      style={{
        borderColor: reading ? 'var(--color-accent)' : 'var(--color-border)',
        background: reading ? 'rgba(139,92,246,0.12)' : 'var(--color-bg-raised)',
        color: reading ? 'var(--color-accent)' : 'var(--color-text-secondary)',
        transition: 'all 150ms var(--ease-out)',
      }}
    >
      <Type size={17} strokeWidth={1.8} />
    </button>
  );
}
