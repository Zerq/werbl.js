import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    build: {

        outDir: "./wwwroot",
        emptyOutDir: true,
        sourcemap: true,
        minify: false
    },
    devtools: {

        // Remove this `apply` property to enable devtools for build as well
        apply: 'serve',
    },
})
