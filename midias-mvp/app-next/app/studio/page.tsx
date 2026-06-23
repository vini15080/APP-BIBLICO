'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Composer } from '@/components/studio/Composer';
import { OutputGrid } from '@/components/studio/OutputGrid';
import { LoadingState } from '@/components/studio/LoadingState';
import type { InputType, OutputType } from '@/lib/types';

export default function StudioPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [selectedOutputs, setSelectedOutputs] = useState<OutputType[]>([
    'banner_pregador', 'legenda_ig', 'carrossel', 'slide_card',
  ]);
  const [generatedOutputs, setGeneratedOutputs] = useState<Partial<Record<OutputType, any>>>({});

  async function handleGenerate(inputType: InputType, inputText: string, outputs: OutputType[]) {
    setSelectedOutputs(outputs);
    setStatus('loading');
    setError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputType, inputText, selectedOutputs: outputs }),
      });

      if (!res.ok) {
        throw new Error('Falha na comunicação com o AI Engine.');
      }

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setGeneratedOutputs(data.outputs);
      setStatus('done');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro desconhecido ao gerar conteúdo.');
      setStatus('idle');
    }
  }

  return (
    <AppShell>
      <div className="w-full max-w-[1080px] mx-auto px-6 md:px-8 pt-9 pb-28 md:pb-16">

        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-4">
          <span
            className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[.12em] font-medium"
            style={{ color: 'var(--color-gold-light)' }}
          >
            <span style={{ display: 'block', width: '18px', height: '1px', background: 'var(--color-gold)' }} />
            Estúdio de conteúdo
          </span>
        </div>

        {/* Título */}
        <h1
          className="mb-3 tracking-tight"
          style={{
            fontFamily: 'var(--font-fraunces), Georgia, serif',
            fontSize: 'clamp(30px, 4.4vw, 46px)',
            fontWeight: 600,
            lineHeight: 1.05,
            color: 'var(--color-text-primary)',
          }}
        >
          Uma mensagem.{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--color-accent-hover)' }}>
            Uma semana
          </em>{' '}
          de conteúdo pronto.
        </h1>

        <p
          className="mb-7 text-[15.5px] leading-relaxed max-w-[560px]"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Suba o tema, o versículo ou o sermão de domingo. O Estúdio gera o banner do pregador,
          os posts, os slides e o devocional — no padrão da sua igreja, prontos pra revisar.
        </p>

        {/* Composer */}
        <Composer onGenerate={handleGenerate} isLoading={status === 'loading'} />

        {/* Mensagem de Erro */}
        {error && (
          <div className="mt-4 p-4 rounded-xl text-sm font-medium border" style={{ background: 'rgba(239,68,68,.1)', borderColor: 'rgba(239,68,68,.3)', color: 'var(--color-danger)' }}>
            ⚠️ {error} Tente novamente.
          </div>
        )}

        {/* Estado loading */}
        {status === 'loading' && <LoadingState />}

        {/* Cards de output */}
        {status === 'done' && <OutputGrid selectedOutputs={selectedOutputs} generatedOutputs={generatedOutputs} />}

        {/* Estado vazio */}
        {status === 'idle' && (
          <div className="mt-16 flex flex-col items-center text-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl grid place-items-center text-3xl"
              style={{
                background: 'rgba(139,92,246,.12)',
                border: '1px solid rgba(139,92,246,.25)',
              }}
              role="img"
              aria-label="Ícone de criação"
            >
              ✨
            </div>
            <div>
              <p className="text-[15px] font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
                Pronto para criar
              </p>
              <p className="text-[13.5px] max-w-xs" style={{ color: 'var(--color-text-secondary)' }}>
                Digite o tema da mensagem acima e selecione o que deseja gerar.
              </p>
            </div>
          </div>
        )}

        {/* Módulos de apoio */}
        {status !== 'loading' && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-[18px]">
            <ModuleCard
              emoji="📚"
              title="Biblioteca teológica"
              desc="Suba livros e estudos. A IA passa a fundamentar todo conteúdo nesse acervo — e cita a obra."
              accent="gold"
            />
            <ModuleCard
              emoji="📝"
              title="Notas do pregador"
              desc="Bloco de anotações por mensagem. Vira insumo direto pro Estúdio gerar a semana."
              accent="violet"
            />
          </div>
        )}
      </div>
    </AppShell>
  );
}

function ModuleCard({
  emoji, title, desc, accent,
}: { emoji: string; title: string; desc: string; accent: 'gold' | 'violet' }) {
  const isGold = accent === 'gold';
  return (
    <div
      className="rounded-2xl p-[18px] flex gap-3.5"
      style={{
        background: 'linear-gradient(180deg, var(--color-bg-raised), #101017)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div
        className="w-[42px] h-[42px] flex-none rounded-xl grid place-items-center text-xl"
        style={{
          background: isGold ? 'rgba(231,194,125,.10)' : 'rgba(139,92,246,.12)',
          border: `1px solid ${isGold ? 'rgba(231,194,125,.25)' : 'rgba(139,92,246,.25)'}`,
        }}
        aria-hidden
      >
        {emoji}
      </div>
      <div>
        <h3 className="text-[14.5px] font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
          {title}
        </h3>
        <p className="text-[12.5px] leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {desc}
        </p>
      </div>
    </div>
  );
}
