import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Port kept from the old Spring Boot app (server.port = 3065).
export default defineConfig({
  plugins: [react()],
  server: { port: 3065 },
  test: { environment: 'node' },
});
