import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from 'vite-plugin-prerender'

export default defineConfig({
  plugins: [
    react(),

    prerender({
      routes: [
        '/',
        '/about',
        '/blog',
        '/blog/how-to-compress-pdf-files-online',
        '/blog/how-to-merge-pdf-files',
        '/blog/how-to-split-pdf-pages',
        '/blog/how-to-password-protect-a-pdf',
      ],
    }),
  ],
})