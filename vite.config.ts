import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Rutas relativas: la web funciona también en un subdirectorio (GitHub Pages).
  base: './',
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.test.ts', 'src/**/*.test.ts'],
  },
})
