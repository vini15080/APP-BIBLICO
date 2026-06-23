import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function PlanPage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="💳"
        title="Plano e Uso"
        desc="Gerencie sua assinatura, veja o consumo de gerações e faça upgrade para o plano Church+."
        phase="em breve"
      />
    </AppShell>
  );
}
