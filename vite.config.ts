// vite.config.ts

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [react()],
    base: '/Web_Portfolio/',
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('/node_modules/three/build/three.core.js')) return 'three-core';
                    if (id.includes('/node_modules/three/build/three.module.js')) return 'three';
                    if (id.includes('/node_modules/three/examples/')) return 'three-examples';
                    if (id.includes('/node_modules/three-stdlib/')) return 'three-addons';
                    if (id.includes('/node_modules/three/')) return 'three';
                    if (id.includes('/node_modules/@react-three/')) return 'react-three';
                },
            },
        },
    },
});
