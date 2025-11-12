/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neutral: {
          DEFAULT: "#1f2937",
          content: "#e5e7eb",
        },
        base: {
          100: "#111827",
          200: "#1f2937",
          content: "#d1d5db",
        },
        accent: "#3b82f6",

        // 👇 Pink secondary theme (matches DaisyUI “pink”)
        secondary: {
          DEFAULT: "#ec4899", // pink-500
          light: "#f472b6", // pink-400
          dark: "#db2777", // pink-600
          content: "#fff", // text color on pink bg
        },

        // 👇 Add other DaisyUI-like color shortcuts
        success: "#22c55e",
        info: "#3b82f6",
        warning: "#facc15",
        error: "#ef4444",
      },
    },
  },
  plugins: [
    function ({ addComponents, theme }) {
      const buttons = {
        ".btn": {
          "@apply font-semibold rounded-lg px-4 py-2 transition duration-200":
            {},
        },
        ".btn-primary": {
          backgroundColor: theme("colors.accent"),
          color: "#fff",
          "&:hover": {
            backgroundColor: theme("colors.accent.dark", "#2563eb"),
          },
        },
        ".btn-secondary": {
          backgroundColor: theme("colors.secondary.DEFAULT"),
          color: theme("colors.secondary.content"),
          "&:hover": {
            backgroundColor: theme("colors.secondary.dark"),
          },
        },
        ".btn-ghost": {
          "@apply bg-transparent hover:bg-base-200 text-base-content": {},
        },
        ".badge": {
          "@apply px-2 py-1 rounded-md text-sm font-semibold": {},
        },
        ".badge-success": {
          backgroundColor: theme("colors.success"),
          color: "#fff",
        },
        ".badge-info": {
          backgroundColor: theme("colors.info"),
          color: "#fff",
        },
        ".badge-error": {
          backgroundColor: theme("colors.error"),
          color: "#fff",
        },
      };

      addComponents(buttons);
    },
  ],
};
