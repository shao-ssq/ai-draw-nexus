import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 后端端口从 .env 的 PORT 读取（process.env 不含 .env 内容，必须用 loadEnv）。
  // 与 server/index.ts 的 dotenv 读取保持一致。
  const env = loadEnv(mode, process.cwd(), '')
  const backendPort = Number(env.PORT) || 8787

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      // Dev server port. strictPort: 端口被占用时直接报错，而不是静默跳到下一个端口
      port: 5173,
      strictPort: true,
      proxy: {
        // Forward API requests to the Node backend (Hono on port $PORT)
        '/api': {
          target: `http://localhost:${backendPort}`,
          changeOrigin: true,
        },
        // Forward drawio self-hosted assets to the Node backend (production
        // serves them from /drawio/* on the same port; in dev, Vite would
        // otherwise hit its SPA fallback and 404).
        '/drawio': {
          target: `http://localhost:${backendPort}`,
          changeOrigin: true,
        },
      },
    },
  }
})
