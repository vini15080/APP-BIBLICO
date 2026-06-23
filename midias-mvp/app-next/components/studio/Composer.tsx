'use client';

import { useState } from 'react';
import { Sparkles, Loader2, Type, BookOpen, FileText, Image } from 'lucide-react';
import { motion } from 'framer-motion';
import type { InputType, OutputType } from '@/lib/types';

const INPUT_TYPES: { type: InputType; label: string }[] = [
  { type: 'tema',      label: 'Tema' },
  { type: 'versiculo', label: 'Versículo' },
  { type: 'sermao',    label: 'Colar sermão' },
];

const OUTPUT_OPTIONS: { type: OutputType; label: string }[] = [
  { type: 'banner_pregador',   label: 'Banner do pregador' },
  { type: 'legenda_ig',        label: 'Legenda IG' },
  { type: 'carrossel',         label: 'Carrossel' },
  { type: 'slide_card',        label: 'Card de slide' },
  { type: 'devocional',        label: 'Devocional' },
  { type: 'ideia_estrategica', label: 'Ideia estratégica' },
];

const INPUT_PLACEHOLDERS: Record<InputType, string> = {
  tema:      'Ex.: O Espírito Santo não é uma força, mas uma pessoa — culto de domingo, 19h',
  versiculo: 'Ex.: João 14:26 — sobre o Consolador',
  sermao:    'Cole aqui o rascunho ou transcrição do sermão…',
};

interface ComposerProps {
  onGenerate: (inputType: InputType, inputText: string, outputs: OutputType[]) => void;
  isLoading: boolean;
}

export function Composer({ onGenerate, isLoading }: ComposerProps) {
  const [inputType, setInputType] = useState<InputType>('tema');
  const [inputText, setInputText] = useState('');
  const [selected, setSelected] = useState<Set<OutputType>>(
    new Set(['banner_pregador', 'legenda_ig', 'carrossel', 'slide_card'])
  );

  function toggleOutput(type: OutputType) {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(type)) {
        if (next.size <= 1) return prev; // ao menos 1 selecionado
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  }

  function handleSubmit() {
    if (!inputText.trim() || isLoading) return;
    onGenerate(inputType, inputText, Array.from(selected));
  }

  return (
    <div
      className="rounded-[18px] p-[18px]"
      style={{
        background: 'linear-gradient(180deg, rgba(21,21,28,.9), rgba(13,13,18,.9))',
        border: '1px solid var(--color-border)',
        boxShadow: '0 30px 70px -40px rgba(0,0,0,.90), inset 0 1px 0 rgba(255,255,255,.05)',
      }}
    >
      {/* Input field */}
      <div
        className="flex gap-3 items-start rounded-[14px] p-3"
        style={{ background: '#0a0a0e', border: '1px solid var(--color-border)' }}
      >
        <Sparkles
          size={18}
          className="mt-0.5 flex-none"
          style={{ color: 'var(--color-accent)', strokeWidth: 1.8 }}
        />
        {inputType === 'sermao' ? (
          <textarea
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder={INPUT_PLACEHOLDERS[inputType]}
            rows={4}
            className="flex-1 bg-transparent text-[15px] outline-none resize-none leading-relaxed"
            style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)' }}
            aria-label="Texto do sermão"
          />
        ) : (
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder={INPUT_PLACEHOLDERS[inputType]}
            className="flex-1 bg-transparent text-[15px] outline-none min-h-[44px]"
            style={{
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-ui)',
            }}
            aria-label={`Entrada do tipo ${inputType}`}
          />
        )}
      </div>

      {/* Input type chips */}
      <div className="flex gap-2 flex-wrap mt-3.5">
        {INPUT_TYPES.map(({ type, label }) => (
          <button
            key={type}
            onClick={() => setInputType(type)}
            className="text-[12.5px] font-medium px-3.5 py-[7px] rounded-full border transition-all duration-[160ms] min-h-[36px]"
            style={{
              color: inputType === type ? '#fff' : 'var(--color-text-secondary)',
              borderColor: inputType === type ? 'rgba(139,92,246,.55)' : 'var(--color-border)',
              background: inputType === type ? 'rgba(139,92,246,.16)' : 'rgba(255,255,255,.04)',
            }}
            aria-pressed={inputType === type}
          >
            {label}
          </button>
        ))}
        <button
          className="text-[12.5px] font-medium px-3.5 py-[7px] rounded-full border min-h-[36px]"
          style={{
            color: 'var(--color-text-secondary)',
            borderColor: 'var(--color-border)',
            background: 'rgba(255,255,255,.04)',
          }}
          aria-label="Adicionar foto do pregador"
        >
          <Image size={13} className="inline mr-1.5" />
          Foto do pregador +
        </button>
      </div>

      {/* Output toggles + Generate button */}
      <div className="flex items-center gap-3 flex-wrap mt-3">
        <div className="flex gap-1.5 flex-wrap flex-1">
          {OUTPUT_OPTIONS.map(({ type, label }) => {
            const on = selected.has(type);
            return (
              <button
                key={type}
                onClick={() => toggleOutput(type)}
                className="text-[11.5px] font-medium px-2.5 py-1.5 rounded-[9px] border transition-all duration-[160ms] flex items-center gap-1.5 min-h-[36px]"
                style={{
                  color: on ? '#fff' : 'var(--color-text-secondary)',
                  borderColor: on ? 'rgba(231,194,125,.40)' : 'var(--color-border)',
                  background: on ? 'rgba(231,194,125,.08)' : 'rgba(255,255,255,.04)',
                }}
                aria-pressed={on}
                aria-label={`${on ? 'Desmarcar' : 'Selecionar'} ${label}`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-none"
                  style={{
                    background: on ? 'var(--color-gold)' : '#3a3a45',
                    boxShadow: on ? '0 0 8px var(--color-gold)' : 'none',
                  }}
                />
                {label}
              </button>
            );
          })}
        </div>

        {/* Generate button */}
        <motion.button
          onClick={handleSubmit}
          disabled={isLoading || !inputText.trim()}
          whileTap={!isLoading ? { scale: 0.97 } : {}}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center gap-2 font-semibold text-[14.5px] rounded-[13px] px-5 py-3 min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(100deg, var(--color-accent-hover), var(--color-accent))',
            color: '#0c0c10',
            boxShadow: isLoading ? 'none' : 'var(--shadow-btn)',
            transition: 'box-shadow 150ms var(--ease-out)',
          }}
          aria-label={isLoading ? 'Gerando conteúdo…' : 'Gerar conteúdo'}
        >
          {isLoading ? (
            <>
              <Loader2 size={17} className="animate-spin" strokeWidth={2} />
              Gerando…
            </>
          ) : (
            <>
              <Sparkles size={17} strokeWidth={2} />
              Gerar conteúdo
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
