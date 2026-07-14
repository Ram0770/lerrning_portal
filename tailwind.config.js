/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        night: "#07111f",
        ink: "#eaf2ff",
        mist: "#9fb0c6",
        cyan: "#21d4fd",
        coral: "#ff6f91",
        lime: "#b8f35f"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(33, 212, 253, 0.2)",
        glass: "0 20px 70px rgba(0, 0, 0, 0.34)"
      },
      backgroundImage: {
        "premium-gradient":
          "radial-gradient(circle at 20% 20%, rgba(33, 212, 253, .28), transparent 26%), radial-gradient(circle at 82% 10%, rgba(255, 111, 145, .22), transparent 28%), linear-gradient(135deg, #07111f 0%, #0d1b32 54%, #111827 100%)"
      }
    }
  },
  plugins: []
};
