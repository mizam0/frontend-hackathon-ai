import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import importPlugin from "eslint-plugin-import";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    prettierConfig,

    {
        plugins: {
            import: importPlugin,
            prettier: prettierPlugin,
        },
        rules: {
            // КРИТИЧНО
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                },
            ],

            // ВАЖНО
            "no-console": "warn",

            // React / Next
            "react-hooks/exhaustive-deps": "warn",

            // Частые баги
            eqeqeq: "error",

            // Импорты
            "import/no-unresolved": "error",
            "import/order": [
                "warn",
                {
                    groups: ["builtin", "external", "internal"],
                    "newlines-between": "always",
                },
            ],

            // Мусор
            "@typescript-eslint/no-explicit-any": "off",
            "no-console": "off",

            // Prettier
            "prettier/prettier": "warn",
        },
        settings: {
            "import/resolver": {
                typescript: {},
            },
        },
    },

    globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
