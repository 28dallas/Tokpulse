import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08090d",
        surface: "#0f1117",
        surface2: "#151824",
        line: "rgba(255,255,255,0.08)",
        muted: "#9aa3b2",
        violet: "#6c63ff",
        pink: "#ff3d6b",
        mint: "#00e5a0"
      },
      fontFamily: {
        body: ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
        display: ["var(--font-clash)", "var(--font-dm-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(108, 99, 255, 0.26)",
        pink: "0 0 30px rgba(255, 61, 107, 0.24)"
      },
      backgroundImage: {
        "radial-violet": "radial-gradient(circle at 20% 20%, rgba(108,99,255,.18), transparent 34%)",
        "radial-pink": "radial-gradient(circle at 80% 0%, rgba(255,61,107,.14), transparent 32%)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        scan: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        }
      },
      animation: {
        "fade-up": "fade-up .65s ease both",
        scan: "scan 1.3s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
