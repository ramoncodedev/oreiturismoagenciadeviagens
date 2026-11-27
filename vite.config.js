import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 127.0.0.1 em vez de "localhost": evita o erro HTTP 431 causado pelo
  // acúmulo de cookies de outros projetos no domínio localhost
  server: { host: '127.0.0.1', port: 5180, open: true },
  preview: { host: '127.0.0.1', port: 5181 },
})
