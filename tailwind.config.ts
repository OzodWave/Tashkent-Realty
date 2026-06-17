import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#0d0e12",
          muted: "#16171e",
          card: "#1c1e27",
          warm: "#121319",
        },
        ink: {
          DEFAULT: "#f3f4f6",
          muted: "#9ca3af",
          faint: "#4b5563",
        },
        accent: {
          DEFAULT: "#3b82f6",
          light: "#60a5fa",
          muted: "#2563eb",
          glow: "rgba(59, 130, 246, 0.15)",
        },
        gold: {
          DEFAULT: "#eab308",
          light: "#fde047",
          muted: "#ca8a04",
          glow: "rgba(234, 179, 8, 0.15)",
        },
        map: {
          surface: "#090a0f",
          raised: "#13141b",
          overlay: "#1a1b24",
          border: "#2e313e",
        },
        unit: {
          available: "#10b981",
          sold: "#ef4444",
          reserved: "#f59e0b",
        },
      },
      fontFamily: {
        display: ["Poppins", "var(--font-display)", "system-ui", "sans-serif"],
        body: ["Inter", "var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 16px rgba(27, 36, 50, 0.05)",
        card: "0 4px 24px rgba(27, 36, 50, 0.07)",
        elevated: "0 12px 40px rgba(27, 36, 50, 0.10)",
        glow: "0 0 24px rgba(12, 110, 95, 0.15)",
        "gold-glow": "0 0 24px rgba(201, 169, 110, 0.18)",
        panel: "0 8px 32px rgba(0, 0, 0, 0.40)",
        pin: "0 4px 12px rgba(0, 0, 0, 0.30)",
        unit: "0 2px 8px rgba(0, 0, 0, 0.20)",
        modal: "0 24px 64px rgba(27, 36, 50, 0.18)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-right": "slideRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
