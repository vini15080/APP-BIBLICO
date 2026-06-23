import Link from 'next/link';

interface ComingSoonProps {
  emoji: string;
  title: string;
  desc: string;
  phase?: string;
}

/**
 * Placeholder elegante para rotas que ainda serão implementadas.
 * Usa os tokens do design-system — sem hex cru.
 */
export function ComingSoon({ emoji, title, desc, phase = 'em breve' }: ComingSoonProps) {
  return (
    <div className="w-full max-w-[560px] mx-auto px-6 pt-20 pb-28 md:pb-16 flex flex-col items-center text-center gap-6">

      {/* Ícone */}
      <div
        className="w-20 h-20 rounded-3xl grid place-items-center text-4xl"
        style={{
          background: 'rgba(139,92,246,.10)',
          border: '1px solid rgba(139,92,246,.22)',
          boxShadow: '0 0 60px -20px rgba(139,92,246,.30)',
        }}
        role="img"
        aria-label={title}
      >
        {emoji}
      </div>

      {/* Badge de fase */}
      <span
        className="text-[10.5px] font-bold uppercase tracking-[.14em] px-3 py-1 rounded-full"
        style={{
          color: 'var(--color-gold-light)',
          background: 'rgba(231,194,125,.10)',
          border: '1px solid rgba(231,194,125,.25)',
        }}
      >
        {phase}
      </span>

      {/* Textos */}
      <div>
        <h1
          className="text-[26px] font-semibold tracking-tight mb-3"
          style={{
            fontFamily: 'var(--font-fraunces), Georgia, serif',
            color: 'var(--color-text-primary)',
          }}
        >
          {title}
        </h1>
        <p
          className="text-[15px] leading-relaxed"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {desc}
        </p>
      </div>

      {/* CTA de volta */}
      <Link
        href="/studio"
        className="flex items-center gap-2 font-semibold text-[14px] rounded-[13px] px-5 py-3 min-h-[44px] transition-all duration-150"
        style={{
          background: 'linear-gradient(100deg, var(--color-accent-hover), var(--color-accent))',
          color: '#0c0c10',
          boxShadow: '0 10px 30px -10px rgba(139,92,246,.60)',
        }}
      >
        ← Voltar ao Estúdio
      </Link>
    </div>
  );
}
