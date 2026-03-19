import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./tests/setup.ts', './vitest-setup.ts'],
        include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
        css: true,
    },
    plugins: [tsconfigPaths()],
    // ssr: {
    //     noExternal: ['@remix-run/dom'],
    // },
});
