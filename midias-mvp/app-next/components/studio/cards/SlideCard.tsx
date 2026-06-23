'use client';

import { useState } from 'react';
import { Download, Check, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { SlideCard as SlideCardType } from '@/lib/types';

interface SlideCardProps {
  data: SlideCardType;
  index: number;
}

export function SlideCard({ data, index }: SlideCardProps) {
  const [reviewed, setReviewed] = useState(false);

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
        <span className="w-2 h-2 rounded-[3px] flex-none" style={{ background: 'var(--color-accent)' }} />
        Card de slide · 1:1
      </div>

      {/* 1:1 typographic preview */}
      <div className="px-4 pt-4 flex-1">
        <div
          className="aspect-square rounded-xl grid place-content-center text-center p-5 border"
          style={{
            background: 'radial-gradient(120% 90% at 50% 0%, #241c3d, #0c0c14)',
            borderColor: 'rgba(255,255,255,.10)',
          }}
          role="img"
          aria-label={data.alt}
        >
          <b
            className="block leading-[1.15] mb-2"
            style={{
              fontFamily: 'var(--font-fraunces), Georgia, serif',
              fontSize: 'clamp(16px, 2.2vw, 19px)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
            }}
          >
            {data.titulo}
          </b>
          <small
            className="block text-[12px] leading-relaxed"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {data.corpo}
          </small>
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
          <Download size={13} /> Baixar PNG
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
