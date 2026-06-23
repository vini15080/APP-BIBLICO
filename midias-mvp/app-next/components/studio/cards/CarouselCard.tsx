'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Check, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Carrossel } from '@/lib/types';

interface CarouselCardProps {
  data: Carrossel;
  index: number;
}

export function CarouselCard({ data, index }: CarouselCardProps) {
  const [current, setCurrent] = useState(0);
  const [reviewed, setReviewed] = useState(false);
  const slide = data.slides[current];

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
        Carrossel · {data.slides.length} slides
      </div>

      {/* Mini slide preview */}
      <div className="px-4 pt-4 flex-1">
        {/* Slide strip */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-3">
          {data.slides.map((s, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="flex-none rounded-[9px] border p-2 text-[9px] flex items-end transition-all duration-150"
              style={{
                width: '74px',
                height: '96px',
                background: i === current
                  ? 'linear-gradient(160deg, #2a1c48, #151019)'
                  : 'linear-gradient(160deg, #221c38, #101019)',
                borderColor: i === current ? 'var(--color-accent)' : 'rgba(255,255,255,.10)',
                color: 'var(--color-text-secondary)',
              }}
              aria-label={`Slide ${i + 1}: ${s.titulo}`}
              aria-pressed={i === current}
            >
              {s.titulo}
            </button>
          ))}
        </div>

        {/* Active slide detail */}
        <div
          className="rounded-xl p-3 mb-2"
          style={{ background: 'rgba(255,255,255,.04)', border: '1px solid var(--color-border)' }}
        >
          <p className="text-xs font-semibold mb-1" style={{ color: 'var(--color-text-secondary)' }}>
            Slide {current + 1}/{data.slides.length} · {slide.titulo}
          </p>
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>
            {slide.corpo}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-1">
          <button
            onClick={() => setCurrent(i => Math.max(0, i - 1))}
            disabled={current === 0}
            className="flex items-center justify-center w-8 h-8 rounded-lg disabled:opacity-30 transition-all duration-150"
            style={{ color: 'var(--color-text-secondary)', background: 'rgba(255,255,255,.06)' }}
            aria-label="Slide anterior"
          >
            <ChevronLeft size={15} />
          </button>
          <div className="flex gap-1">
            {data.slides.map((_, i) => (
              <span
                key={i}
                className="rounded-full transition-all duration-150"
                style={{
                  width: i === current ? '16px' : '6px',
                  height: '6px',
                  background: i === current ? 'var(--color-accent)' : 'var(--color-border)',
                }}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrent(i => Math.min(data.slides.length - 1, i + 1))}
            disabled={current === data.slides.length - 1}
            className="flex items-center justify-center w-8 h-8 rounded-lg disabled:opacity-30 transition-all duration-150"
            style={{ color: 'var(--color-text-secondary)', background: 'rgba(255,255,255,.06)' }}
            aria-label="Próximo slide"
          >
            <ChevronRight size={15} />
          </button>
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
          <ImagePlus size={13} /> Gerar imagens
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
