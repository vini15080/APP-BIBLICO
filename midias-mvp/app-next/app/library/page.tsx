import { AppShell } from '@/components/layout/AppShell';
import { ComingSoon } from '@/components/shared/ComingSoon';

export default function LibraryPage() {
  return (
    <AppShell>
      <ComingSoon
        emoji="📚"
        title="Biblioteca Teológica"
        desc="Suba livros, estudos e comentários bíblicos. A IA passa a fundamentar todo conteúdo nesse acervo — e cita a obra, nunca inventa referência."
        phase="fase 2"
      />
    </AppShell>
  );
}
