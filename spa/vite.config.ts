import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import checker from 'vite-plugin-checker'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
    plugins: [
        react(),
        tsconfigPaths(),
        checker({ eslint: { useFlatConfig: true, lintCommand: 'eslint .' }, typescript: true }),
    ],
    server: {
        port: 3000,
        strictPort: true,
        host: true,
    },
    envPrefix: 'PUB_',
    base: '/',
})
