'use client';

import { BannerCard } from './cards/BannerCard';
import { CaptionCard } from './cards/CaptionCard';
import { CarouselCard } from './cards/CarouselCard';
import { SlideCard } from './cards/SlideCard';
import { DevotionalCard } from './cards/DevotionalCard';
import { StrategicCard } from './cards/StrategicCard';
import type { OutputType } from '@/lib/types';

interface OutputGridProps {
  selectedOutputs: OutputType[];
  generatedOutputs: Partial<Record<OutputType, any>>;
}

export function OutputGrid({ selectedOutputs, generatedOutputs }: OutputGridProps) {
  // Ordered for visual impact: banner first (showpiece), then smaller cards
  const ORDER: OutputType[] = [
    'banner_pregador',
    'legenda_ig',
    'carrossel',
    'slide_card',
    'devocional',
    'ideia_estrategica',
  ];

  const visible = ORDER.filter(t => selectedOutputs.includes(t));

  // Assign stagger index only to visible items
  const indexMap: Partial<Record<OutputType, number>> = {};
  visible.forEach((t, i) => { indexMap[t] = i; });

  return (
    <div className="mt-8 grid grid-cols-12 gap-[18px]">
      {visible.includes('banner_pregador') && generatedOutputs.banner_pregador && (
        <BannerCard
          data={generatedOutputs.banner_pregador}
          index={indexMap['banner_pregador']!}
        />
      )}
      {visible.includes('legenda_ig') && generatedOutputs.legenda_ig && (
        <CaptionCard
          data={generatedOutputs.legenda_ig}
          index={indexMap['legenda_ig']!}
        />
      )}
      {visible.includes('carrossel') && generatedOutputs.carrossel && (
        <CarouselCard
          data={generatedOutputs.carrossel}
          index={indexMap['carrossel']!}
        />
      )}
      {visible.includes('slide_card') && generatedOutputs.slide_card && (
        <SlideCard
          data={generatedOutputs.slide_card}
          index={indexMap['slide_card']!}
        />
      )}
      {visible.includes('devocional') && generatedOutputs.devocional && (
        <DevotionalCard
          data={generatedOutputs.devocional}
          index={indexMap['devocional']!}
        />
      )}
      {visible.includes('ideia_estrategica') && generatedOutputs.ideia_estrategica && (
        <StrategicCard
          data={generatedOutputs.ideia_estrategica}
          index={indexMap['ideia_estrategica']!}
        />
      )}
    </div>
  );
}
