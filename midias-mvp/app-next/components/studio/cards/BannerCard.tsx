'use client';

import { useState } from 'react';
import { Download, Check, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { BannerPregador } from '@/lib/types';

interface BannerCardProps {
  data: BannerPregador;
  index: number;
}

export function BannerCard({ data, index }: BannerCardProps) {
  const [reviewed, setReviewed] = useState(false);

  return (
    <motion.div
      className="col-span-12 md:col-span-6 rounded-2xl overflow-hidden border"
      style={{
        background: 'var(--color-bg-raised)',
        borderColor: 'var(--color-border)',
        boxShadow: 'var(--shadow-card)',
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.2, 0.7, 0.2, 1],
        delay: index * 0.09,
      }}
    >
      {/* Card header */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b text-xs font-semibold tracking-wide"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
      >
        <span
          className="w-2 h-2 rounded-[3px] flex-none"
          style={{ background: 'var(--color-accent)' }}
        />
        Banner do pregador · 4:5
      </div>

      {/* SHOWPIECE — "luz do alto" composition */}
      <div className="px-4 pt-4 pb-0">
        <div
          className="relative rounded-2xl overflow-hidden flex flex-col justify-end"
          style={{
            height: '330px',
            background: 'linear-gradient(160deg, #1a1430, #0b0b14)',
          }}
        >
          {/* Sacred light halo */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(420px 300px at 78% 10%, rgba(231,194,125,.30), transparent 60%), radial-gradient(360px 360px at 80% 12%, rgba(139,92,246,.35), transparent 62%)',
            }}
          />

          {/* Silhueta do pregador (placeholder elegante) */}
          <div
            className="absolute right-4 bottom-0 flex-none overflow-hidden"
            style={{
              width: '160px',
              height: '250px',
              borderRadius: '80px 80px 0 0',
              background: 'linear-gradient(180deg, #3a3350, #15131f)',
              filter: 'saturate(.8)',
            }}
            aria-label="Espaço para foto do pregador"
          >
            <div
              className="absolute inset-0 grid place-items-center text-center"
              style={{ fontSize: '10px', color: 'rgba(255,255,255,.35)', letterSpacing: '.08em' }}
            >
              foto do<br />pregador
            </div>
          </div>

          {/* Content layer */}
          <div className="relative z-10 p-6">
            <p
              className="text-[11px] uppercase tracking-[.22em] mb-2"
              style={{ color: 'var(--color-gold-light)' }}
            >
              {data.tipo_culto}
            </p>
            <h2
              className="font-semibold leading-[1.02] mb-4 max-w-[62%]"
              style={{
                fontFamily: 'var(--font-fraunces), Georgia, serif',
                fontSize: 'clamp(22px, 3.5vw, 30px)',
                color: 'var(--color-text-primary)',
              }}
            >
              {data.tema}
            </h2>
            <div className="flex flex-wrap gap-2">
              <span
                className="text-[11.5px] font-semibold px-2.5 py-1 rounded-[7px]"
                style={{ background: 'var(--color-gold-light)', color: '#0c0c10' }}
              >
                {data.data}
              </span>
              <span
                className="text-[11.5px] font-semibold px-2.5 py-1 rounded-[7px]"
                style={{ background: 'var(--color-gold-light)', color: '#0c0c10' }}
              >
                {data.horario}
              </span>
              <span
                className="text-[11.5px] text-white px-2.5 py-1 rounded-[7px]"
                style={{
                  background: 'rgba(255,255,255,.10)',
                  backdropFilter: 'blur(4px)',
                  WebkitBackdropFilter: 'blur(4px)',
                }}
              >
                {data.pregador}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-4">
        <ActionBtn onClick={() => {}}>
          <Download size={13} /> Baixar story 9:16
        </ActionBtn>
        <ActionBtn onClick={() => {}}>
          Versão A3
        </ActionBtn>
        <ActionBtn onClick={() => {}}>
          <RotateCcw size={13} /> Regenerar
        </ActionBtn>
        <button
          onClick={() => setReviewed(v => !v)}
          className="ml-auto flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-[9px] border min-h-[36px] transition-all duration-150"
          style={{
            color: reviewed ? 'var(--color-success)' : 'var(--color-text-secondary)',
            borderColor: reviewed ? 'rgba(52,211,153,.3)' : 'var(--color-border)',
            background: reviewed ? 'rgba(52,211,153,.08)' : 'rgba(255,255,255,.04)',
          }}
          aria-label={reviewed ? 'Marcado como revisado' : 'Marcar como revisado'}
        >
          <Check size={13} />
          {reviewed ? 'Revisado ✓' : 'Marcar revisado'}
        </button>
      </div>
    </motion.div>
  );
}

function ActionBtn({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
      className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-[9px] border min-h-[36px] transition-colors duration-150"
      style={{
        color: 'var(--color-text-secondary)',
        borderColor: 'var(--color-border)',
        background: 'rgba(255,255,255,.04)',
      }}
    >
      {children}
    </motion.button>
  );
}
