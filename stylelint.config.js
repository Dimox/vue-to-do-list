/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-recommended-vue', 'stylelint-config-recess-order'],
  plugins: ['stylelint-order'],
  overrides: [
    { files: ['**/*.scss'], customSyntax: 'postcss-scss' },
    { files: ['**/*.vue'], customSyntax: 'postcss-html' },
  ],
  ignoreFiles: ['**/vendor/**'],
  defaultSeverity: 'warning',
  rules: {
    'at-rule-empty-line-before': [
      'always',
      {
        ignore: ['first-nested', 'after-comment'],
        ignoreAtRules: ['use', 'if', 'else', 'for', 'return'],
        except: ['blockless-after-blockless'],
      },
    ],
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['mixin', 'include', 'for', 'use', 'each'],
      },
    ],
    'color-named': 'never',
    'comment-whitespace-inside': 'always',
    'comment-empty-line-before': [
      'always',
      {
        except: ['first-nested'],
        ignore: ['after-comment', 'stylelint-commands'],
      },
    ],
    'declaration-no-important': true,
    'declaration-block-no-duplicate-properties': [
      true,
      {
        ignore: ['consecutive-duplicates-with-different-values'],
      },
    ],
    'declaration-empty-line-before': 'never',
    'function-url-quotes': 'always',
    'function-no-unknown': [
      true,
      {
        ignoreFunctions: ['nth'],
      },
    ],
    'font-weight-notation': 'named-where-possible',
    'font-family-name-quotes': 'always-where-recommended',
    'length-zero-no-unit': true,
    'no-descending-specificity': null,
    'no-empty-source': null,
    'selector-class-pattern': [
      // https://regex101.com/r/oVy9R4/1
      '^[a-z]([-]?[a-z0-9]+)*(__[a-z0-9]([-]?[a-z0-9]+)*)?(--[a-z0-9]([-]?[a-z0-9]+)*)?$',
      {
        message: (name) => {
          return `Expected class selector "${name}" to match BEM CSS pattern.`
        },
        resolveNestedSelectors: true,
      },
    ],
    'selector-no-qualifying-type': null,
    'selector-attribute-quotes': 'always',
    'selector-pseudo-element-colon-notation': 'double',
    'order/order': [
      ['custom-properties', 'dollar-variables', 'declarations', 'at-rules'],
      {
        unspecified: 'bottom',
      },
    ],
    'rule-empty-line-before': [
      'always',
      {
        except: ['first-nested'],
        ignore: ['after-comment'],
      },
    ],
    'unit-disallowed-list': ['px'],
  },
}
