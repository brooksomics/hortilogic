import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      // Node >= 22 ships an experimental global localStorage that is
      // undefined without --localstorage-file and shadows jsdom's
      // implementation, breaking every test that touches localStorage.
      // Vitest 5 has no poolOptions (silently ignored); execArgv is top-level.
      execArgv: ['--no-experimental-webstorage'],
      // App tests run role queries over 286 crops: ~2s locally, 5-6s on CI runners.
      testTimeout: 15_000,
    },
  })
)
