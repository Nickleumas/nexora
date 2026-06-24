import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pure static export — every page prerenders to HTML and lands in `out/`.
  // No middleware, no SSR, no edge runtime. Deploys cleanly to Cloudflare
  // Pages (or any static host) without an adapter.
  output: 'export',
  // `next/image` optimizer needs a runtime. With static export we disable it
  // and rely on the SVG and source-set images being correctly sized.
  images: { unoptimized: true },
  // Friendly URLs without trailing dot-html. Next will emit /en/about/index.html.
  trailingSlash: false
};

export default withNextIntl(nextConfig);
