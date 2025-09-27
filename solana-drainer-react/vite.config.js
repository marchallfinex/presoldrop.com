import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    global: 'globalThis',
    'process.env': {}
  },
  resolve: {
    alias: {
      buffer: 'buffer'
    }
  },
  server: {
    host: true, // این خط برای شنیدن روی همه اینترفیس‌ها است
    allowedHosts: [
      '102996b91469.ngrok-free.app' // آدرس ngrok خود را اینجا قرار دهید
    ]
  }
});