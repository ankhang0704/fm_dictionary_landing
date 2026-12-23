import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      sign: "rgb(var(--sign) / <alpha-value>)",
      night: "rgb(var(--night) / <alpha-value>)",
      ink: "rgb(var(--ink) / <alpha-value>)",
      quiet: "rgb(var(--quiet) / <alpha-value>)",
      line: "rgb(var(--line) / <alpha-value>)",
      tint: "rgb(var(--tint) / <alpha-value>)",
      sky: "rgb(var(--sky) / <alpha-value>)",
    },
    fontFamily: {
      sans: ["var(--font-overpass)", "system-ui", "sans-serif"],
      ipa: ["var(--font-ipa)", "Segoe UI", "sans-serif"],
    },
    extend: {
      fontSize: {
        display: ["clamp(2.375rem, 1.4rem + 3.6vw, 4.25rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        title: ["clamp(2.25rem, 1.5rem + 2.8vw, 3.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        section: ["clamp(1.75rem, 1.3rem + 1.7vw, 2.75rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        lead: ["clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)", { lineHeight: "1.55" }],
      },
      maxWidth: { page: "76rem", prose: "42rem" },
      borderRadius: { plate: "10px", panel: "18px" },
    },
  },
  plugins: [],
};

export default config;
