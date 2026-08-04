import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // These user-provided pixel assets deliberately render at native resolution.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "coverage/**", "node_modules/**"]),
]);
