import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        wine: { 50: "#f8f4f2", 100: "#efe4df", 600: "#7e2435", 700: "#671b2b", 800: "#4c1421", 900: "#2f0d15" },
        cream: "#f8f5ef",
        gold: "#b98b45",
      },
      boxShadow: { soft: "0 12px 35px rgba(47,13,21,.09)" },
    },
  },
  plugins: [],
} satisfies Config;
