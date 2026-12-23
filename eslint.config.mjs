// ESLint config: Next.js Core Web Vitals and TypeScript rules (run with npm run lint)
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Static export: next/image needs a server, and the build doesn't catch it
  {
    rules: {
      "no-restricted-imports": [
        "error",
        { name: "next/image", message: "Use the Picture component." },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".wrangler/**", // Wrangler's generated files
  ]),
]);

export default eslintConfig;
