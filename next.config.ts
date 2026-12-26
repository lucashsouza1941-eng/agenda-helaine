import type { NextConfig } from 'next';

// Cabeçalhos de segurança enviados em todas as páginas.
// A política de conteúdo (CSP) diz ao navegador de onde o site pode carregar coisas:
// só dele mesmo, do Cloudflare (verificação anti-spam) e do Supabase (fotos do mural).
const dev = process.env.NODE_ENV !== 'production';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.supabase.co",
  "font-src 'self' data:",
  `connect-src 'self' https://challenges.cloudflare.com${dev ? ' ws:' : ''}`,
  "frame-src https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');
const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // O site não pode ser aberto dentro de outro site (evita botões falsos por cima).
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
  // Não anuncia qual tecnologia o site usa.
  poweredByHeader: false,
  // O mural recebe fotos por Server Action. O navegador reduz a foto antes de enviar
  // (até 2 MB); o padrão do Next, 1 MB, barraria fotos válidas.
  experimental: { serverActions: { bodySizeLimit: '3mb' } },
  // O provador lê as fotos-modelo das tranças no servidor para mandar à IA.
  outputFileTracingIncludes: { '/provador': ['./public/images/servicos/*.jpg'] },
};

export default nextConfig;
