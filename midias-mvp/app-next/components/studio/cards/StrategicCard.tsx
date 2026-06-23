'use client';

import { useState } from 'react';
import { Calendar, Check, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { IdeiaEstrategica } from '@/lib/types';

interface StrategicCardProps {
  data: IdeiaEstrategica;
  index: number;
}

const FORMAT_LABELS: Record<string, string> = {
  reels: 'Reels',
  carrossel: 'Carrossel',
  story: 'Story',
  post: 'Post',
};

const FORMAT_COLORS: Record<string, string> = {
  reels: 'var(--color-danger)',
  carrossel: 'var(--color-accent)',
  story: 'var(--color-gold)',
  post: 'var(--color-success)',
};

export function StrategicCard({ data, index }: StrategicCardProps) {
  const [reviewed, setReviewed] = useState(false);

  return (
    <motion.div
      className="col-span-12 md:col-span-6 rounded-2xl overflow-hidden border flex flex-col"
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
        <span className="w-2 h-2 rounded-[3px] flex-none" style={{ background: 'var(--color-gold)' }} />
        Ideia estratégica · {data.ideia}
      </div>

      {/* Body */}
      <div className="px-4 pt-4 pb-2 flex-1">
        <p className="text-[13px] mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {data.objetivo}
        </p>

        {/* Week plan grid */}
        <div className="grid gap-2">
          {data.pecas_sugeridas.map((peca, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-xl px-3 py-2.5"
              style={{ background: 'rgba(255,255,255,.04)', border: '1px solid var(--color-border)' }}
            >
              <span
                className="flex-none text-[10px] font-bold w-8 text-center pt-0.5"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {peca.dia}
              </span>
              <span
                className="flex-none text-[10px] font-semibold px-1.5 py-0.5 rounded-md mt-0.5"
                style={{
                  color: FORMAT_COLORS[peca.formato] ?? 'var(--color-text-secondary)',
                  background: `${FORMAT_COLORS[peca.formato] ?? 'var(--color-border)'}18`,
                  border: `1px solid ${FORMAT_COLORS[peca.formato] ?? 'var(--color-border)'}30`,
                }}
              >
                {FORMAT_LABELS[peca.formato]}
              </span>
              <span className="text-[12.5px] leading-snug" style={{ color: 'var(--color-text-primary)' }}>
                {peca.resumo}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 px-4 py-4">
        <motion.button
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-[9px] border min-h-[36px]"
          style={{ color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)', background: 'rgba(255,255,255,.04)' }}
        >
          <Calendar size={13} /> Agendar semana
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
