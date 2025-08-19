import { defineConfig } from "vite";

export default defineConfig({
  // Configuración para cargar variables de entorno
  envPrefix: "VITE_",

  // Configuración del servidor de desarrollo
  server: {
    port: 3000,
    open: true,
  },

  // Configuración de build para librería
  build: {
    outDir: "dist",
    sourcemap: false,
    minify: true,
    lib: {
      entry: "src/strategies/index.ts",
      name: "IntegrationWidgetStrategies",
      fileName: "strategies",
      formats: ["es", "umd"],
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {},
      },
    },
  },
});
