/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210 40% 98%)",
        accent: "hsl(222.2 47.4% 11.2%)",
        bg: "hsl(222.2 47.4% 11.2%)",
        surface: "hsl(224 71.4% 4.9%)",
        text: "hsl(210 40% 98%)",
        success: "hsl(142.1 76.2% 36.3%)",
        danger: "hsl(0 72.2% 51.9%)",
        warning: "hsl(48 96% 40%)",
        border: "hsl(215 27.9% 16.9%)",
        input: "hsl(215 27.9% 16.9%)",
        ring: "hsl(222.2 47.4% 11.2%)",
        muted: "hsl(215 27.9% 16.9%)",
        "muted-foreground": "hsl(217.9 10.6% 64.9%)",
      },
    },
  },
  plugins: [],
}