// Import Packages
import { defineConfig } from 'vite';
import path from 'node:path';


// https://vitejs.dev/config
export default defineConfig({
    resolve: {
        alias: {
            // Map your paths here
            '@': path.resolve(__dirname, './src/renderer'),
            '@public': path.resolve(__dirname, './public'),
        },
    },
});