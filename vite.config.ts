import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { componentTagger } from 'lovable-tagger';

export default defineConfig(({ mode }) => {
  const isDev = mode === 'development';

  return {
    // 👇 Use '/' if deployed at domain root
    base: '/',
    
    server: {
      host: '0.0.0.0',   // for LAN access in local dev
      port: 8080,
    },

    plugins: [
      react(),
      isDev && componentTagger(), // Only load in dev
    ].filter(Boolean),

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    build: {
      // Optional: Customize output dir or other build behaviors here
      outDir: 'dist',
      sourcemap: isDev, // Dev-friendly sourcemaps
    },
  };
});

/*
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

*/