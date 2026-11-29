import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// PAGES_BASE: đường dẫn con khi build cho GitHub Pages (ví dụ /dao-autopilot/). Vercel để mặc định '/'.
export default defineConfig({
  base: process.env.PAGES_BASE || '/',
  plugins: [react()],
})
