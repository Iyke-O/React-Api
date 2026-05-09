import { defineConfig, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react';

function loadJsAsJsx() {
  return {
    name: 'load-js-as-jsx',
    async transform(code, id) {
      if (!/src\/.*\.js$/.test(id.replace(/\\/g, '/'))) {
        return null;
      }

      return transformWithEsbuild(code, id, {
        loader: 'jsx',
        jsx: 'automatic',
      });
    },
  };
}

export default defineConfig({
  plugins: [
    loadJsAsJsx(),
    react({
      include: '**/*.{js,jsx}',
    }),
  ],
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
});
