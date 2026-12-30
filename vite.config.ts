import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  // Resolve the actual public URL during a Vercel build, without hardcoding a domain.
  const env = loadEnv(mode, '.', 'VERCEL_');
  const host = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-share-card',
        transformIndexHtml(html) {
          if (!host || !/^[a-z0-9.-]+$/i.test(host)) return html;
          const origin = 'https://' + host;
          return html
            .replace('content="/assets/og-image.jpg"', 'content="' + origin + '/assets/og-image.jpg"')
            .replace('</head>', '<meta property="og:url" content="' + origin + '/" />\n    <link rel="canonical" href="' + origin + '/" />\n  </head>');
        },
      },
    ],
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: { motion: ['framer-motion'], react: ['react', 'react-dom'] },
        },
      },
    },
  };
});
