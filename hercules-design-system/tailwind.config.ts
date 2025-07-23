import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
    "./index.html"
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Cyberpunk color extensions
        cyber: {
          blue: "hsl(var(--cyber-blue))",
          electric: "hsl(var(--electric-blue))",
          green: "hsl(var(--neon-green))",
          orange: "hsl(var(--neon-orange))",
          purple: "hsl(var(--cyber-purple))",
          red: "hsl(var(--cyber-red))",
          pink: "hsl(var(--cyber-pink))",
        },
        matrix: {
          green: "hsl(var(--matrix-green))",
        },
        hologram: {
          blue: "hsl(var(--hologram-blue))",
        },
        status: {
          operational: "var(--status-operational)",
          warning: "var(--status-warning)",
          error: "var(--status-error)",
          offline: "var(--status-offline)",
          maintenance: "var(--status-maintenance)",
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // Cyberpunk animations
        "holographic-shimmer": {
          "0%": { "background-position": "-200% center" },
          "100%": { "background-position": "200% center" },
        },
        "float-3d": {
          "0%, 100%": { 
            transform: "translateY(0) rotateX(0deg) rotateY(0deg)"
          },
          "50%": { 
            transform: "translateY(-10px) rotateX(5deg) rotateY(2deg)"
          },
        },
        "energy-ripple": {
          "0%": {
            transform: "scale(0.8)",
            opacity: "1",
          },
          "100%": {
            transform: "scale(1.8)",
            opacity: "0",
          },
        },
        "matrix-rain": {
          "0%": {
            transform: "translateY(-100vh)",
            opacity: "0",
          },
          "10%": {
            opacity: "1",
          },
          "90%": {
            opacity: "1",
          },
          "100%": {
            transform: "translateY(100vh)",
            opacity: "0",
          },
        },
        "data-flow": {
          "0%, 100%": {
            transform: "translateY(0) scale(1)",
            opacity: "0.3",
          },
          "25%": {
            transform: "translateY(-20px) scale(1.1)",
            opacity: "0.7",
          },
          "50%": {
            transform: "translateY(-40px) scale(1.2)",
            opacity: "1",
          },
          "75%": {
            transform: "translateY(-20px) scale(1.1)",
            opacity: "0.7",
          },
        },
        "cyber-scan": {
          "0%": {
            transform: "translateX(-100%)",
            opacity: "0",
          },
          "50%": {
            opacity: "1",
          },
          "100%": {
            transform: "translateX(100%)",
            opacity: "0",
          },
        },
        "particle-drift": {
          "0%": {
            transform: "translate(0, 0) rotate(0deg)",
            opacity: "0.5",
          },
          "25%": {
            transform: "translate(10px, -15px) rotate(90deg)",
            opacity: "0.8",
          },
          "50%": {
            transform: "translate(-5px, -30px) rotate(180deg)",
            opacity: "1",
          },
          "75%": {
            transform: "translate(-20px, -45px) rotate(270deg)",
            opacity: "0.8",
          },
          "100%": {
            transform: "translate(-35px, -60px) rotate(360deg)",
            opacity: "0",
          },
        },
        "grid-float": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(5px, 5px)" },
        },
        "glow-pulse": {
          "0%, 100%": { 
            "box-shadow": "0 0 5px var(--cyber-blue), 0 0 10px var(--cyber-blue), 0 0 15px var(--cyber-blue)"
          },
          "50%": { 
            "box-shadow": "0 0 10px var(--cyber-blue), 0 0 20px var(--cyber-blue), 0 0 30px var(--cyber-blue)"
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // Cyberpunk animations
        "holographic-shimmer": "holographic-shimmer 3s infinite",
        "float-3d": "float-3d 3s ease-in-out infinite",
        "energy-ripple": "energy-ripple 1.5s infinite",
        "matrix-rain": "matrix-rain 3s linear infinite",
        "data-flow": "data-flow 4s ease-in-out infinite",
        "cyber-scan": "cyber-scan 2s linear infinite",
        "particle-drift": "particle-drift 6s linear infinite",
        "grid-float": "grid-float 10s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(0, 255, 255, 0.5)",
        "glow-green": "0 0 20px rgba(0, 255, 0, 0.5)",
        "glow-orange": "0 0 20px rgba(255, 165, 0, 0.5)",
        "glow-purple": "0 0 20px rgba(138, 43, 226, 0.5)",
        "glow-red": "0 0 20px rgba(255, 0, 0, 0.5)",
      },
      backdropBlur: {
        'xs': '2px',
      },
      fontFamily: {
        'mono': ['Monaco', 'Menlo', 'Ubuntu Mono', 'monospace'],
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config