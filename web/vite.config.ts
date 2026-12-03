import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  //This connected the front end to the back end.
  //Will only work if back end is running on port 3000.
  server: {
    proxy: { '/api': 'http://localhost:3000' },
  },
  //devtools helps to debug components
  devtools: {
    apply: 'serve',
  },
})
