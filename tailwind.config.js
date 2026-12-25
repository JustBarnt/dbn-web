import { join } from "path";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,svelte,ts}", join(require.resolve("@skeletonlabs/skeleton"), "../**/*.{html,js,svelte,ts}")],
  theme: {
    extend: {
      fontFamily: {
        ostrich_black: ["ostrich_sansblack", "sans-serif"],
        ostrich_med: ["ostrich_sansmedium", "sans-serif"],
        neonoir: ["NeonoirBold", "sans-serif"]
      }
    }
  },
  plugins: []
};
