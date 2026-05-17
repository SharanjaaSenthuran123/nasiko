/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nasiko: {
          brand: {
            DEFAULT: "#2563eb",
            foreground: "#ffffff",
          },
          surface: {
            DEFAULT: "#f8fafc",
            muted: "#f1f5f9",
          },
        },
      },
      boxShadow: {
        nasiko: "0 1px 2px 0 rgb(15 23 42 / 0.06), 0 8px 24px -4px rgb(15 23 42 / 0.08)",
      },
    },
  },
  plugins: [],
};
