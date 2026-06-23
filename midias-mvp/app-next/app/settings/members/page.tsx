import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function MembersPage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="👥"
        title="Membros e Papéis"
        desc="Convide a equipe de comunicação da sua igreja e defina quem pode criar, revisar ou apenas visualizar o conteúdo gerado."
        phase="em breve"
      />
    </AppShell>
  );
}
