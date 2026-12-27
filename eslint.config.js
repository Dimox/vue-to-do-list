import eslint from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import { defineConfig } from 'eslint/config'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import eslintPluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import tsEslint from 'typescript-eslint'
import vueEslintParser from 'vue-eslint-parser'

export default defineConfig(
  ...eslintPluginVue.configs['flat/recommended'],
  eslint.configs.recommended,
  tsEslint.configs.recommended,
  stylistic.configs.recommended,
  {
    plugins: {
      '@stylistic': stylistic,
      '@typescript-eslint': tsEslint.plugin,
      'simple-import-sort': simpleImportSort,
      'vue': eslintPluginVue,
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
      '@stylistic/arrow-parens': ['error', 'as-needed'],
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: ['const', 'let', 'var'], next: '*' },
        { blankLine: 'any', prev: ['const', 'let', 'var'], next: ['const', 'let', 'var'] },
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'always', prev: ['case', 'default'], next: '*' },
      ],
      '@stylistic/switch-colon-spacing': ['error', { after: true, before: false }],
      '@typescript-eslint/no-unused-vars': 'warn',
      'vue/multi-word-component-names': 'off',
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
      'simple-import-sort/imports': [
        'error',
        {
          // https://github.com/lydell/eslint-plugin-simple-import-sort#custom-grouping
          groups: [
            ['^node:'], // Node.js builtins prefixed with `node:`
            ['^vue$', '^@?\\w'], // Packages
            ['^(@/components)(/.*|$)'],
            ['^(@/|../(.*))(api|composables|i18n|modules|stores|utils)(/.*|$)'],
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
