/** Design tokens taken from the Figma file (apqarfJWM1nrnO4iwGIdH8). */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      colors: {
        canvas: "#f6f8fb",     // page background
        navy: "#11243b",       // sidebar, app bar, welcome panel
        navy2: "#1b334e",      // workspace note, step cards
        brand: "#2859df",      // primary blue
        brandSoft: "#edf2ff",  // tinted blue surfaces, active pills
        ink: "#14243a",        // primary text
        muted: "#617086",      // secondary text
        line: "#dfe6ef",       // borders
        head: "#edf2f8",       // table header
        ok: "#14745b", okBg: "#e8f5ef",
        bad: "#af3346", badBg: "#fff0f2",
        side: "#b8c8dc",       // sidebar text
        sideLabel: "#a8bcd4",
        sideNote: "#d0ddec",
        accent: "#9db8ff",     // light blue on dark
        mobileMeta: "#bdcee2",
      },
    },
  },
  plugins: [],
};
