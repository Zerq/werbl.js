import { defineConfig } from 'vitest/config';
export default defineConfig({
    test: {
        reporters: ['verbose'],
        "environment": "happy-dom",
        "globals": true,
        globalSetup: ["./vitest.global.ts"]
    },
});
//# sourceMappingURL=vitest.config.js.map