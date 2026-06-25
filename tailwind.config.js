/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        vels: {
          blue: "#1E3A8A",      // Logo Royal Blue
          gold: "#F59E0B",      // Logo Golden Yellow (UGC Shield)
          crimson: "#B91C1C",   // Logo Crimson Red (NAAC Ribbon)
          navy: "#0F172A",      // Dark Deep Slate
          slate: "#64748B",     // Cool Slate
          light: "#F8FAFC",     // Premium light mode background
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        serif: ["var(--font-serif)", "Merriweather", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'premium': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
