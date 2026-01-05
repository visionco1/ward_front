import path from "path";
import svgr from "vite-plugin-svgr";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@ui": path.resolve(__dirname, "./src/components/ui"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@routes": path.resolve(__dirname, "./src/routes"),
      "@store": path.resolve(__dirname, "./src/store"),
      "@types": path.resolve(__dirname, "./src/types"),
      "@style": path.resolve(__dirname, "./src/assets/style"),
      "@layouts": path.resolve(__dirname, "./src/layouts"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@helpers": path.resolve(__dirname, "./src/utils/helpers.ts"),
      "@services": path.resolve(__dirname, "./src/services"),
      "@lang": path.resolve(__dirname, "./src/services/lang"),
      "@icons": path.resolve(__dirname, "./src/components/icons"),
      "@f": path.resolve(__dirname, "./src/features"),
      "@d": path.resolve(__dirname, "./src/dashboard"),
      "@df": path.resolve(__dirname, "./src/dashboard/features"),
    },
  },
  plugins: [react(), svgr()],
});
