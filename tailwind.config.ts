import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   "#2563eb",
        surface:   "#ffffff",
        "surface-low":  "#f3f4f5",
        "surface-high": "#e7e8e9",
        bg:        "#f8f9fa",
        border:    "#e5e7eb",
        "on-surface":      "#191c1d",
        "on-surface-muted": "#6b7280",
        success:   "#10b981",
        warning:   "#f59e0b",
        danger:    "#ef4444",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.06)",
        elevated: "0 10px 30px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
