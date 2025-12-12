import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), 
      },
    },
  },
  
  // *** ADICIONE ESTA SEÇÃO PARA RESOLVER O ERRO DE EXPORTAÇÃO DO CHAKRA ***
  optimizeDeps: {
    include: [
      '@chakra-ui/react',
      // Adicione todos os componentes Chakra que você está usando
      '@chakra-ui/react/components', 
      'react-icons/fi', // Se você usar ícones
    ],
  },
  // **********************************************************************
});