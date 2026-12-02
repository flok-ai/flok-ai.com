import stylistic from '@stylistic/eslint-plugin'
import { globalIgnores } from 'eslint/config'
import globals from 'globals'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  globalIgnores(['preview-dist/', 'flok-preview.html']),
  {
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      'semi': 'off',
      'no-prototype-builtins': 'off',
      'no-unused-vars': ['error', { args: 'none' }],
      'vue/require-default-prop': 'off',
      'vue/attribute-hyphenation': ['warn', 'always'],
      'vue/max-attributes-per-line': ['error', {
        singleline: { max: 3 },
        multiline: { max: 1 },
      }],
      'vue/html-closing-bracket-spacing': 'error',
      'vue/html-self-closing': 'error',
      'vue/html-indent': ['error', 2, { baseIndent: 1 }],
      'vue/multi-word-component-names': 'error',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@stylistic/brace-style': ['error', 'stroustrup'],
      '@stylistic/no-multi-spaces': ['error', { ignoreEOLComments: true }],
      '@stylistic/space-before-function-paren': ['error', 'always'],
    },
  },
  {
    files: ['app/app.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
)
