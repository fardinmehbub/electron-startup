// Import Packages
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';


// https://vitejs.dev/config
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            // Map your paths here
            '@': path.resolve(__dirname, './src/renderer'),
            '@public': path.resolve(__dirname, './public'),
        },
    },
});