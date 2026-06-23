'use client';

import { motion } from 'framer-motion';

export function LoadingState() {
  return (
    <div className="mt-8 grid grid-cols-12 gap-[18px]" aria-live="polite" aria-label="Gerando conteúdo…">
      {/* Banner skeleton — 6 cols */}
      <SkeletonCard cols={6} height={420} delay={0} />
      {/* 3 small skeletons — 4 cols each */}
      <SkeletonCard cols={4} height={280} delay={0.07} />
      <SkeletonCard cols={4} height={280} delay={0.14} />
      <SkeletonCard cols={4} height={280} delay={0.21} />
      {/* 2 more — 4 cols */}
      <SkeletonCard cols={4} height={240} delay={0.28} />
      <SkeletonCard cols={6} height={320} delay={0.35} />
    </div>
  );
}

function SkeletonCard({ cols, height, delay }: { cols: number; height: number; delay: number }) {
  return (
    <motion.div
      className={`col-span-12 md:col-span-${cols} rounded-2xl overflow-hidden border`}
      style={{
        height,
        background: 'var(--color-bg-raised)',
        borderColor: 'var(--color-border)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay }}
    >
      {/* Header shimmer */}
      <div className="h-10 border-b flex items-center px-4 gap-2" style={{ borderColor: 'var(--color-border)' }}>
        <Shimmer className="w-2 h-2 rounded-[3px]" />
        <Shimmer className="w-32 h-3 rounded-md" />
      </div>
      {/* Body shimmer */}
      <div className="p-4 flex flex-col gap-3">
        <Shimmer className="w-full h-4 rounded-md" />
        <Shimmer className="w-4/5 h-4 rounded-md" />
        <Shimmer className="w-3/5 h-4 rounded-md" />
        <Shimmer className="w-full h-32 rounded-xl mt-2" />
      </div>
    </motion.div>
  );
}

function Shimmer({ className }: { className: string }) {
  return (
    <div
      className={className}
      style={{
        background: 'linear-gradient(90deg, var(--color-border) 25%, rgba(255,255,255,.07) 50%, var(--color-border) 75%)',
        backgroundSize: '200% auto',
        animation: 'shimmer 1.6s linear infinite',
      }}
    />
  );
}
