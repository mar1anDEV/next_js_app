import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

/**
 * Unit tests (Vitest + React Testing Library), set up as in Next's Vitest guide.
 * - resolve.tsconfigPaths: makes `@/...` imports work in tests (built into Vite now)
 * - jsdom: a fake browser DOM so components can render
 * Note: async Server Components can't be unit-tested yet; test them end-to-end instead.
 */
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
  },
})
