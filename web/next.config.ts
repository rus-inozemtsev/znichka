/**
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/output
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/output#caveats
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/headers
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/proxyClientMaxBodySize
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites
 */
import type { NextConfig } from "next";

/** Policy that lets the pages connect only to their own origin. */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: import.meta.dirname,
  reactCompiler: true,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "Strict-Transport-Security", value: "max-age=63072000" },
      ],
    },
    {
      source: "/app/:path*",
      headers: [{ key: "Referrer-Policy", value: "same-origin" }],
    },
    {
      source: "/n",
      headers: [{ key: "Referrer-Policy", value: "same-origin" }],
    },
    {
      source: "/sw.js",
      headers: [{ key: "Cache-Control", value: "private, no-cache" }],
    },
  ],
  experimental: { proxyClientMaxBodySize: "25mb" },
  rewrites: async () => [
    {
      source: "/stats/:path(script.js|api/send)",
      destination: "http://umami-web:3000/:path",
    },
  ],
  redirects: async () => [
    { source: "/en", destination: "/", permanent: true },
    { source: "/en/:path+", destination: "/:path+", permanent: true },
    { source: "/about", destination: "/", permanent: true },
    { source: "/app/start", destination: "/app", permanent: true },
    {
      source: "/:locale(be|ru)/about",
      destination: "/:locale",
      permanent: true,
    },
  ],
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
