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
        /* ── Light theme (landing, detail pages) ────────────── */
        canvas: {
          DEFAULT: "#fafafa",
          muted: "#f3f4f6",
          card: "#ffffff",
          warm: "#f9fafb",
        },
        ink: {
          DEFAULT: "#111827",
          muted: "#6b7280",
          faint: "#9ca3af",
        },
        accent: {
          DEFAULT: "#16a34a",
          light: "#22c55e",
          muted: "#15803d",
          glow: "rgba(22, 163, 74, 0.12)",
        },
        brand: {
          DEFAULT: "#16a34a",
          light: "#22c55e",
          muted: "#15803d",
        },

        /* ── Map page (dark) ────────────────────────────────── */
        map: {
          surface: "#090a0f",
          raised: "#13141b",
          overlay: "#1a1b24",
          border: "#2e313e",
        },

        /* ── Unit status colors ─────────────────────────────── */
        unit: {
          available: "#16a34a",
          sold: "#ef4444",
          reserved: "#f59e0b",
        },
      },
      fontFamily: {
        display: ["Poppins", "var(--font-display)", "system-ui", "sans-serif"],
        body: ["Inter", "var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)",
        card: "0 4px 16px rgba(0, 0, 0, 0.06)",
        elevated: "0 12px 40px rgba(0, 0, 0, 0.08)",
        glow: "0 0 24px rgba(22, 163, 74, 0.12)",
        panel: "0 8px 32px rgba(0, 0, 0, 0.40)",
        pin: "0 4px 12px rgba(0, 0, 0, 0.30)",
        unit: "0 2px 8px rgba(0, 0, 0, 0.10)",
        modal: "0 24px 64px rgba(0, 0, 0, 0.15)",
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
