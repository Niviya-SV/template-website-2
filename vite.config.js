import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// VITE_BASE is set by the GitHub Actions workflow from the real repository name.
export default defineConfig({ plugins: [react()], base: process.env.VITE_BASE || '/' })
