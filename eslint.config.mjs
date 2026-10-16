import tseslint from '@typescript-eslint/tseslint';
import eslintPluginAstro from 'eslint-plugin-astro';

export default [
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
];
