/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#101828",
          cobalt: "#1d4ed8",
          sky: "#38bdf8",
          amber: "#f59e0b",
          mist: "#eef6ff",
          slate: "#475467",
        },
      },
      fontFamily: {
        display: ["Poppins", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.12)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(56,189,248,0.35), transparent 35%), radial-gradient(circle at bottom right, rgba(245,158,11,0.25), transparent 30%), linear-gradient(135deg, #f8fbff 0%, #eef6ff 45%, #ffffff 100%)",
      },
    },
  },
  plugins: [],
};
