import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function NotificationsPage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="🔔"
        title="Notificações"
        desc="Configure alertas de limite de uso, novidades do produto e lembretes da programação da semana."
        phase="em breve"
      />
    </AppShell>
  );
}
