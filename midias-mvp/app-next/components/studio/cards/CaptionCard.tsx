'use client';

import { useState } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { LegendaIG } from '@/lib/types';

interface CaptionCardProps {
  data: LegendaIG;
  index: number;
}

export function CaptionCard({ data, index }: CaptionCardProps) {
  const [copied, setCopied] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const fullText = `${data.gancho}\n\n${data.corpo}\n\n${data.cta}\n\n${data.hashtags.join(' ')}`;

  function handleCopy() {
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <motion.div
      className="col-span-12 md:col-span-4 rounded-2xl overflow-hidden border"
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
        Legenda · Instagram
      </div>

      {/* Body */}
      <div className="px-4 py-4 flex-1">
        <p className="text-[13.5px] leading-[1.65]" style={{ color: '#d8d8de' }}>
          <strong style={{ color: 'var(--color-text-primary)' }}>{data.gancho}</strong>
          {' '}
          {expanded
            ? <>{data.corpo}<br /><br />{data.cta}</>
            : <>{data.corpo.slice(0, 120)}{data.corpo.length > 120 ? '…' : ''}</>
          }
        </p>
        {data.corpo.length > 120 && (
          <button
            onClick={() => setExpanded(v => !v)}
            className="text-[12px] mt-2 font-medium"
            style={{ color: 'var(--color-accent)' }}
          >
            {expanded ? 'Ver menos' : 'Ver mais'}
          </button>
        )}
        <p className="mt-3 text-[12px]" style={{ color: 'var(--color-accent-hover)' }}>
          {data.hashtags.join(' ')}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 px-4 pb-4">
        <motion.button
          onClick={handleCopy}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-[9px] border min-h-[36px] transition-colors duration-150"
          style={{ color: 'var(--color-text-secondary)', borderColor: 'var(--color-border)', background: 'rgba(255,255,255,.04)' }}
          aria-label="Copiar legenda"
        >
          {copied ? <><Check size={13} /> Copiado!</> : <><Copy size={13} /> Copiar</>}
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
          aria-label={reviewed ? 'Marcado como revisado' : 'Marcar como revisado'}
        >
          <Check size={13} /> {reviewed ? '✓' : 'OK'}
        </button>
      </div>
    </motion.div>
  );
}
