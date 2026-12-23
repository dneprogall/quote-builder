import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx,js,jsx,mts,mjs}"],
      reporter: ["text", "json-summary"],
      thresholds: {
        "src/shared/lib/**/*.{ts,tsx,js,jsx,mts,mjs}": {
          branches: 85,
          perFile: true,
        },
      },
    },
  },
});
