import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function SecurityPage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="🔒"
        title="Segurança"
        desc="Altere sua senha, visualize sessões ativas e configure autenticação de dois fatores para proteger sua conta."
        phase="em breve"
      />
    </AppShell>
  );
}
