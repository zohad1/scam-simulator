import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Also in vercel.json. */
const headers = {
  'Content-Security-Policy':
    "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

/** The API is optional. Without it, the site works and hides the count. */
const proxy = { '/api': process.env.API_URL ?? 'http://127.0.0.1:3002' };

export default defineConfig({
  plugins: [react()],
  // Inlined fonts would need a weaker security policy.
  build: { assetsInlineLimit: 0 },
  server: { proxy },
  preview: { headers, proxy },
});
