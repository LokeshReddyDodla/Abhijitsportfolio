/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", md: "2rem", lg: "3rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0F766E",     // Teal-700 — primary
          hover: "#0B5650",       // Teal-800 — hover/pressed
          soft: "#CCFBF1",        // Teal-100 — chip backgrounds
          tint: "#F0FDFA",        // Teal-50 — section bands
          accent: "#0E7490",      // Cyan-700 — secondary highlight
          ink: "#042F2E",         // Teal-950 — text on brand-soft
        },
        // Warm neutrals — for "human" sections (about, awards, testimonials)
        warm: {
          50: "#FBF7F0",          // Parchment background
          100: "#F4ECDC",         // Card on parchment
          accent: "#92400E",      // Amber-800 — warm headline accent
          gold: "#D97706",        // Amber-600 — light accent
        },
        ink: {
          900: "#0B1220",
          800: "#111827",
          700: "#1F2937",
          600: "#374151",
          500: "#4B5563",
          400: "#6B7280",
          300: "#D1D5DB",
          200: "#E5E7EB",
          100: "#F3F4F6",
        },
        surface: {
          0: "#FFFFFF",
          50: "#F8FAFC",
          100: "#F1F5F9",
        },
        success: "#15803D",       // Slightly deeper green for AA on white
        warning: "#B45309",       // Amber-700 — warmer than orange
        danger: "#B91C1C",        // Red-700 — AA-compliant on white
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Source Serif 4"', '"Source Serif Pro"', 'Georgia', 'serif'],
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
        xl: "28px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(11,18,32,0.05)",
        md: "0 4px 16px rgba(11,18,32,0.06), 0 1px 2px rgba(11,18,32,0.04)",
        lg: "0 24px 48px rgba(11,18,32,0.08), 0 4px 12px rgba(11,18,32,0.04)",
        focus: "0 0 0 4px rgba(15,118,110,0.18)",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(.2,.8,.2,1)",
        emphasized: "cubic-bezier(.3,0,0,1)",
      },
      maxWidth: {
        prose: "720px",
        container: "1280px",
      },
      backgroundImage: {
        "grid-soft":
          "radial-gradient(circle at 1px 1px, rgba(11,18,32,0.06) 1px, transparent 0)",
      },
      backgroundSize: {
        "grid-24": "24px 24px",
      },
    },
  },
  plugins: [],
};
