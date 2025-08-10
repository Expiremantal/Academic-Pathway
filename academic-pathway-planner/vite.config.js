import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default ({ mode }) => {
  // Load env file based on `mode` in the current working directory
  const env = loadEnv(mode, process.cwd(), '');

  return defineConfig({
    plugins: [react()],
    optimizeDeps: {
      include: ['date-fns']
    },
    define: {
      'process.env': env
    }
  });
};