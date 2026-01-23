// @ts-check
const eslint = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
const prettierConfig = require("eslint-config-prettier");

module.exports = defineConfig([
  {
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      // УБИРАЕМ tseslint.configs.stylistic - он содержит агрессивные автофиксы
      angular.configs.tsRecommended,
      prettierConfig,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // Ваши текущие правила
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "app",
          style: "camelCase",
        },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: "app",
          style: "kebab-case",
        },
      ],

      // ОТКЛЮЧАЕМ агрессивные правила, которые меняют type на interface
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/prefer-function-type": "off",

      // ОТКЛЮЧАЕМ правила, меняющие new Map()
      "@typescript-eslint/prefer-regexp-exec": "off",
      "prefer-regex-literals": "off",

      // Другие возможные проблемные правила
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/consistent-indexed-object-style": "off",

      // Если хотите type вместо interface
      // "@typescript-eslint/consistent-type-definitions": ["error", "type"],

      // Дополнительно: настройка предпочтений
      "prefer-const": "warn", // вместо error, если он слишком агрессивен
      "@typescript-eslint/no-inferrable-types": "warn",

      // ПРАВИЛА ДЛЯ ПУСТЫХ СТРОК:
      "padding-line-between-statements": [
        "error",
        // Пустая строка перед class, interface, enum, function
        { "blankLine": "always", "prev": "*", "next": ["class", "interface", "enum", "function"] },
        // Пустая строка после class, interface, enum, function
        { "blankLine": "always", "prev": ["class", "interface", "enum", "function"], "next": "*" },
        // Пустая строка между свойствами класса
        { "blankLine": "always", "prev": ["field", "method"], "next": ["field", "method"] }
      ],

      "lines-between-class-members": [
        "error",
        "always",
        { "exceptAfterSingleLine": true }
      ]
    },
  },
  {
    files: ["**/*.html"],
    extends: [
      angular.configs.templateRecommended,
      angular.configs.templateAccessibility,
      prettierConfig,
    ],
    plugins: {
      "@angular-eslint/template": angular.templatePlugin,
      "html": require("eslint-plugin-html")
    },
    // Правила для шаблонов
    rules: {
      // Настройка форматирования атрибутов в шаблонах
      "@angular-eslint/template/attributes-order": ["error", {
        "alphabetical": false,
        "order": [
          "STRUCTURAL_DIRECTIVE",
          "TEMPLATE_REFERENCE",
          "INPUT_BINDING",
          "TWO_WAY_BINDING",
          "ATTRIBUTE_BINDING",
          "OUTPUT_BINDING"
        ]
      }],
      "@angular-eslint/template/cyclomatic-complexity": ["error", { maxComplexity: 10 }],
    },
    languageOptions: {
      parser: require("@angular-eslint/template-parser"),
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    }
  }
]);
