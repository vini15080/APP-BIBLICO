import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function BrandKitPage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="🎨"
        title="Brand Kit da Igreja"
        desc="Configure o nome, logo, tom de voz, público, paleta de cores e hashtags padrão da sua igreja. Esses dados são injetados em todo conteúdo gerado."
        phase="em breve"
      />
    </AppShell>
  );
}
