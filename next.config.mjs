/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    inlineCss: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/:dir(opt|cards|hero|projects)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async rewrites() {
    return [{ source: "/ikigai/app", destination: "/ikigai/app/index.html" }];
  },
  async redirects() {
    return [
      {
        source: "/casi-studio",
        destination: "/progetti",
        permanent: true,
      },
      {
        source: "/casi-studio/:slug",
        destination: "/progetti/:slug",
        permanent: true,
      },
      {
        source: "/progetti/automazione-promemoria-appuntamenti",
        destination: "/progetti/tre-tasti",
        permanent: true,
      },
      {
        source: "/progetti/dentista-automazione",
        destination: "/progetti/tre-tasti",
        permanent: true,
      },
      {
        source: "/progetti/ordine-pagamento-qr",
        destination: "/progetti",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
