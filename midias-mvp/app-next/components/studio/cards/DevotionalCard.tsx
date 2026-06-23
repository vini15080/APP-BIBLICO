'use client';

import { useState } from 'react';
import { MessageCircle, Check, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Devocional } from '@/lib/types';

interface DevotionalCardProps {
  data: Devocional;
  index: number;
}

export function DevotionalCard({ data, index }: DevotionalCardProps) {
  const [reviewed, setReviewed] = useState(false);
  const [sent, setSent] = useState(false);

  function handleWhatsApp() {
    const text = encodeURIComponent(
      `*${data.titulo}*\n\n${data.texto}\n\n_Oração: ${data.oracao}_\n\n📖 ${data.versiculo_referencia}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener');
    setSent(true);
  }

  return (
    <motion.div
      className="col-span-12 md:col-span-4 rounded-2xl overflow-hidden border flex flex-col"
      style={{
        background: 'var(--color-bg-raised)',
        borderColor: 'var(--color-border)',
        boxShadow: 'var(--shadow-card)',
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1], delay: index * 0.09 }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b text-xs font-semibold tracking-wide"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
      >
        <span className="w-2 h-2 rounded-[3px] flex-none" style={{ background: 'var(--color-wa)' }} />
        Devocional · WhatsApp
      </div>

      {/* Body */}
      <div className="px-4 py-4 flex-1">
        <p className="text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
          {data.titulo}
        </p>
        <p className="text-[13.5px] leading-relaxed mb-3" style={{ color: '#d8d8de' }}>
          {data.texto}
        </p>
        <p className="text-[13px] italic leading-relaxed mb-2" style={{ color: 'var(--color-text-secondary)' }}>
          {data.oracao}
        </p>
        <p className="text-[12px]" style={{ color: 'var(--color-accent-hover)' }}>
          📖 {data.versiculo_referencia}
        </p>
        {data.aviso_teologico && (
          <div
            className="mt-3 rounded-lg p-2.5 text-[11.5px] leading-relaxed"
            style={{
              background: 'rgba(251,191,36,.08)',
              border: '1px solid rgba(251,191,36,.25)',
              color: 'var(--color-warning)',
            }}
          >
            ⚠️ {data.aviso_teologico}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 px-4 pb-4 flex-wrap">
        <motion.button
          onClick={handleWhatsApp}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-[9px] min-h-[36px] transition-colors duration-150"
          style={{
            background: sent ? 'rgba(37,211,102,.80)' : 'var(--color-wa)',
            color: '#0c0c10',
          }}
          aria-label="Enviar no WhatsApp"
        >
          <MessageCircle size={13} />
          {sent ? 'Enviado!' : 'Enviar no WhatsApp'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-[9px] border min-h-[36px]"
          style={{ color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)', background: 'rgba(255,255,255,.04)' }}
        >
          <RotateCcw size={13} /> Regenerar
        </motion.button>
        <button
          onClick={() => setReviewed(v => !v)}
          className="ml-auto flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded-[9px] border min-h-[36px] transition-all duration-150"
          style={{
            color: reviewed ? 'var(--color-success)' : 'var(--color-text-secondary)',
            borderColor: reviewed ? 'rgba(52,211,153,.3)' : 'var(--color-border)',
            background: reviewed ? 'rgba(52,211,153,.08)' : 'rgba(255,255,255,.04)',
          }}
          aria-label={reviewed ? 'Revisado' : 'Marcar como revisado'}
        >
          <Check size={13} /> {reviewed ? '✓' : 'OK'}
        </button>
      </div>
    </motion.div>
  );
}
