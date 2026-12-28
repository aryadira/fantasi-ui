import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    {
      // The docs use their own copy of the artwork, so a branch shows its own files.
      name: "local-art",
      enforce: "pre",
      transform: (code, id) =>
        id.endsWith("/fantasy-art.ts") ? code.replace("https://aryadira.github.io/fantasy-ui/art", "./art") : undefined,
    },
  ],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
})
