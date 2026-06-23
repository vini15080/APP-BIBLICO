import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // PWA: manifest.json em /public + meta tags no layout.tsx
  // next-pwa não é compatível com Next.js 16 Turbopack.
  // Service worker será adicionado na fase de produção via solução compatível.
};

export default nextConfig;
