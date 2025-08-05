// eslint.config.js
import { defineConfig } from 'eslint/config';
import expoConfig from 'eslint-config-expo/flat';
import tseslint from 'typescript-eslint';

export default defineConfig([
  ...expoConfig,
  ...tseslint.config({
    ignores: ['dist/*', 'node_modules'],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: { ...globals.browser },
    },
    rules: {
      "prefer-const": "error",
      "@typescript-eslint/no-empty-interface": "off",
    },
  }),
]);