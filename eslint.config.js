import js from "@eslint/js";
import globals from "globals";
import babelParser from "@babel/eslint-parser";
import nextPlugin from "@next/eslint-plugin-next";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import unusedImports from "eslint-plugin-unused-imports";
import promisePlugin from "eslint-plugin-promise";
import storybookPlugin from "eslint-plugin-storybook";
import prettierConfig from "eslint-config-prettier";

/**
 * ESLint 10 flat config mirroring `/common-tools/.eslint.js` from `agentic-context-docs`.
 *
 * Uses `@babel/eslint-parser` for TypeScript + JSX syntax parsing so ESLint 10
 * runs cleanly alongside TypeScript 7 (`tsc --noEmit` and `next build` handle
 * full type checking).
 */
const reactVersion = { react: { version: "19.2.4" } };

export default [
  {
    ignores: [
      ".next/**",
      "gql/**",
      "node_modules/**",
      "storybook-static/**",
      "next-env.d.ts",
    ],
  },

  js.configs.recommended,

  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        ecmaFeatures: { jsx: true },
        babelOptions: {
          configFile: false,
          babelrc: false,
          parserOpts: {
            plugins: ["typescript", "jsx"],
          },
        },
      },
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
        React: "readonly",
        JSX: "readonly",
      },
    },
    settings: {
      ...reactVersion,
      "import/resolver": {
        node: { extensions: [".js", ".jsx", ".ts", ".tsx"] },
      },
    },
    plugins: {
      "@next/next": nextPlugin,
      react: reactPlugin,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      import: importPlugin,
      "unused-imports": unusedImports,
      promise: promisePlugin,
      storybook: storybookPlugin,
    },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      ...importPlugin.flatConfigs.recommended.rules,

      // --- mirrored from common-tools/.eslint.js ---
      "array-callback-return": 0,
      "arrow-body-style": 0,
      "global-require": 0,
      "consistent-return": 0,
      "prefer-template": 0,
      "no-useless-constructor": 0,
      "jsx-a11y/img-has-alt": 0,
      "jsx-a11y/no-onchange": 0,
      "jsx-a11y/media-has-caption": 1,
      // let next/link package handle anchor attributes
      "jsx-a11y/anchor-is-valid": 0,
      // next/link handles the href, so anchors without href are still interactive
      "jsx-a11y/no-noninteractive-tabindex": ["error", { tags: ["a"] }],
      // throwing false negatives on components using Atomics.Image
      "jsx-a11y/alt-text": 0,
      quotes: 0,
      // This rule doesn't work well with tsconfig paths
      "import/no-unresolved": 0,
      "import/no-anonymous-default-export": [
        "warn",
        {
          allowArray: true,
          allowArrowFunction: true,
          allowAnonymousClass: false,
          allowAnonymousFunction: false,
          allowCallExpression: true,
          allowLiteral: true,
          allowObject: true,
        },
      ],
      "jsx-quotes": 2,
      "block-scoped-var": 0,
      "comma-dangle": 0,
      "comma-spacing": 2,
      "generator-star-spacing": 0,
      indent: 0,
      "no-alert": 2,
      "no-console": [
        "error",
        {
          allow: ["warn", "error", "info", "debug"],
        },
      ],
      "no-debugger": 2,
      semi: 0,
      "no-empty-pattern": 1,
      "no-extra-semi": 0,
      "no-unused-vars": [
        0,
        {
          args: "after-used",
          varsIgnorePattern: "PropTypes",
          argsIgnorePattern: "[iI]gnored",
        },
      ],
      "no-trailing-spaces": 2,
      "no-multiple-empty-lines": 2,
      "no-underscore-dangle": 0,
      "max-len": [
        "error",
        {
          ignoreComments: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
        },
      ],
      "padded-blocks": 0,
      "prefer-const": 2,
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react/no-unknown-property": ["error", { ignore: ["transform-origin"] }],
      "react/react-in-jsx-scope": 0,
      "react/prop-types": 0,
      "space-before-function-paren": 0,
      "spaced-comment": 2,
      "unused-imports/no-unused-imports": 2,
      camelcase: [
        "error",
        { properties: "never", ignoreGlobals: true, allow: ["^UNSAFE_"] },
      ],
    },
  },

  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-undef": 0,
      "import/named": 0,
      "import/no-named-as-default-member": 0,
      // Disabled for TS files because Babel's AST does not mark type-only
      // imports as used; `noUnusedLocals: true` in tsconfig.json enforces unused checks.
      "unused-imports/no-unused-imports": 0,
    },
  },

  {
    files: ["**/*.d.ts"],
    rules: { "no-redeclare": 0 },
  },

  prettierConfig,
];
