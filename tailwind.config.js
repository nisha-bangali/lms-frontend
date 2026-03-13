module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#0B1F3A", // deep navy
        accent: "#0EA5A4",  // teal
        gold: "#F6C85F",    // highlight
      },
    },
  },
 plugins: [require('@tailwindcss/typography')],
};
