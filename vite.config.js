import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  base: '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  define: {
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
  },
  ssgOptions: {
    formatting: 'minify',
    format: 'cjs',
    includedRoutes(paths) {
      // '/'와 '/bm'만 정적 HTML 생성
      return paths.filter(path => path === '/' || path === '/bm')
    }
  }
})
