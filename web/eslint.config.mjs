import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The design keeps exact srcset/sizes on plain <img> tags.
  // Links between pages are plain <a> on purpose: the design system's page scripts (public/assets)
  // set themselves up once per full page load, so client-side navigation would leave them unmounted.
  {
    rules: {
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The design system runtime, vendored as-is from the static build.
    "public/assets/**",
  ]),
]);

export default eslintConfig;
