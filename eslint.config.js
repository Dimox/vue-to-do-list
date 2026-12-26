import { defineConfig } from 'eslint/config'
import eslint from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import eslintPluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import tsEslint from 'typescript-eslint'
import vueEslintParser from 'vue-eslint-parser'

export default defineConfig(
  ...eslintPluginVue.configs['flat/recommended'],
  eslint.configs.recommended,
  tsEslint.configs.recommended,
  eslintConfigPrettier,
  {
    plugins: {
      '@typescript-eslint': tsEslint.plugin,
      'simple-import-sort': simpleImportSort,
      vue: eslintPluginVue,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
      },
      parser: tsEslint.parser,
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
      sourceType: 'module',
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
      'vue/multi-word-component-names': 'off',
      'simple-import-sort/imports': [
        'error',
        {
          // https://github.com/lydell/eslint-plugin-simple-import-sort#custom-grouping
          groups: [
            ['^node:'], // Node.js builtins prefixed with `node:`
            ['^vue$', '^@?\\w'], // Packages
            ['^(@/components)(/.*|$)'],
            ['^(@/|../(.*))(api|composables|modules|stores|utils)(/.*|$)'],
            ['^@/(types)(/.*|$)'],
            ['^\\.'], // Anything that starts with a dot
            ['^\\u0000'], // Side effect imports
            ['^'], // Anything not matched in another group
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      parser: vueEslintParser,
      parserOptions: {
        parser: tsEslint.parser,
      },
    },
  },
)
