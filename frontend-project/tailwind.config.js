export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1rem",
        lg: "2rem",
        xl: "4rem"
      }
    },
    extend: {
      colors: {
        ink: "#111827",         // dark gray
        brand: "#0e7490",      // dark cyan (teal-600)
        leaf: "#0f766e",
        gold: "#b45309",
        muted: "#6b7280",
        surface: "#ffffff",
        canvas: "#f8fafc"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        "soft-lg": "0 10px 30px rgba(31,41,51,0.06)",
        "elevate": "0 6px 18px rgba(31,41,51,0.08)"
      },
      borderRadius: {
        xl: "1rem"
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
          "100%": { transform: "translateY(0)" }
        },
        pulseSlow: {
          "0%": { opacity: "1" },
          "50%": { opacity: ".6" },
          "100%": { opacity: "1" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSlow: "pulseSlow 3s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
