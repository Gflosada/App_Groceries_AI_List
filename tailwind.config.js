/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F8FAF7",
        surface: "#FFFFFF",
        ink: "#17201A",
        muted: "#68746B",
        line: "#E3E9E1",
        primary: "#2F7D46",
        "primary-dark": "#215D34",
        accent: "#F4B942",
        danger: "#C84242"
      },
      borderRadius: {
        app: "8px"
      }
    }
  },
  plugins: []
};
