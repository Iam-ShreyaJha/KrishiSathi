// frontend/vite.config.js (Final Configuration for Network Access)

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // *** NEW CONFIGURATION ADDED HERE ***
  server: {
    // This tells Vite to listen on your network's IP address (not just localhost)
    host: '0.0.0.0', 
    
    // Sets the port (5173 is the default, good to be explicit)
    port: 5173,         
    
    // Ensures the port is used exclusively (helps bypass some blocks)
    strictPort: true, 
  }
  // *** END NEW CONFIGURATION ***
})