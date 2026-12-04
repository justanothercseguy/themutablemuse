import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        roseDust: "var(--rose-dust)",
        candyPink: "var(--candy-pink)",
        rustRed: "var(--rust-red)",
        creamIvory: "var(--cream-ivory)",
        bronzeDark: "var(--bronze-dark)",
        bronzeLight: "var(--bronze-light)",
        inkPlum: "var(--ink-plum)",
        roseShadow: "var(--rose-shadow)",
      },
      fontFamily: {
        script: ["var(--font-script)", "'Pinyon Script'", "'Great Vibes'", "cursive"],
        serif: ["var(--font-serif)", "'Cormorant Garamond'", "'Playfair Display'", "serif"],
        display: ["var(--font-display)", "'Playfair Display'", "serif"],
        label: ["var(--font-label)", "'Jost'", "sans-serif"],
      },
      boxShadow: {
        pill: "6px 7px 0px 0px #8B5763",
        pillRust: "6px 7px 0px 0px #70221B",
        foil: "0 10px 28px -6px rgba(168, 100, 58, 0.35)",
        storybook: "0 16px 40px -12px rgba(58, 25, 22, 0.22)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
        shimmerSweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        sparklePulse: {
          "0%, 100%": { transform: "scale(0.92)", opacity: "0.75" },
          "50%": { transform: "scale(1.12)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        floatSlow: "floatSlow 5.5s ease-in-out infinite",
        shimmerSweep: "shimmerSweep 1.2s ease-in-out",
        sparklePulse: "sparklePulse 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
