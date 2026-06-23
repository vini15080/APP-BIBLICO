import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function SchedulePage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="📅"
        title="Agenda"
        desc="Visualize e gerencie todos os posts agendados, cultos e eventos da igreja em um calendário centralizado."
        phase="fase 2"
      />
    </AppShell>
  );
}
