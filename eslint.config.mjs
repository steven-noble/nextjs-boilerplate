import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import storybook from 'eslint-plugin-storybook'

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    ...storybook.configs['flat/recommended'],
    {
        // CSF files default-export an anonymous meta object. The Storybook plugin
        // only turns this off for import-x; Next uses eslint-plugin-import.
        files: ['**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)'],
        rules: { 'import/no-anonymous-default-export': 'off' },
    },
    globalIgnores([
        '.next/**',
        'out/**',
        'build/**',
        'storybook-static/**',
        'playwright-report/**',
        'test-results/**',
        'next-env.d.ts',
    ]),
])
