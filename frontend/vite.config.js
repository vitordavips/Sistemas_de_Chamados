// frontend/vite.config.js
// ---------------------------------------------------------------------------
// Configuração do Vite para o frontend React.
// Define host e porta para funcionar corretamente dentro do container Docker.
// ---------------------------------------------------------------------------

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Plugin do React para suporte a JSX e Fast Refresh
  plugins: [react()],
  server: {
    // Host 0.0.0.0 permite acesso externo ao container
    host: "0.0.0.0",
    // Porta padrão do Vite
    port: 5173,
  },
});
