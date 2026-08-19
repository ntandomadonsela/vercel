import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// TanStack Start + Tailwind v4, deploying to Vercel.
// The Nitro Vite plugin builds a portable server (SSR routes, server
// functions and middleware). Vercel auto-detects TanStack Start + Nitro
// and runs the server as Vercel Functions on Fluid compute — no extra
// build configuration or preset is required.
export default defineConfig({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart(),
    nitro(),
    viteReact(),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"],
  },
});
