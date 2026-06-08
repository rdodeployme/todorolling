import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        junk: {
          green: "#00ed00",
          black: "#050505",
          ink: "#111111",
          cloud: "#f5f5f5"
        }
      },
      boxShadow: {
        command: "0 24px 70px rgba(0, 0, 0, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
