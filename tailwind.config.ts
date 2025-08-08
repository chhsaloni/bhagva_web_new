// tailwind.config.ts
import type { Config } from "tailwindcss";
import flowbitePlugin from "flowbite/plugin";
import tailwindcssAnimate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],

  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./node_modules/flowbite/**/*.js",
    "./src/**/*.{js,ts,jsx,tsx}",
    // Flowbite
  ],

  prefix: "",

  theme: {
    fontFamily: {
      // ➜ both families are now accessible: `font-sans` & `font-inter`
      sans: ["Manrope", "system-ui", "serif"],
      inter: ["Inter", "system-ui", "sans-serif"],
      poppins: ["Poppins", "sans-serif"],
    },

    container: {
      center: true,
      padding: "2rem", // ← “2rem” from the second file
      screens: { "2xl": "1400px" }, // ← extra screen size
    },

    extend: {
      /* ---------------- Shadows ---------------- */
      boxShadow: {
        md: "0px 2px 4px -1px rgba(175, 182, 201, 0.2)",
        lg: "0 1rem 3rem rgba(0, 0, 0, 0.175)",
        "dark-md":
          "rgba(145, 158, 171, 0.3) 0px 0px 2px 0px, rgba(145, 158, 171, 0.02) 0px 12px 24px -4px",
        sm: "0 6px 24.2px -10px rgba(41, 52, 61, .22)",
        "btn-shadow": "0 9px 17.5px rgba(0, 0, 0, .05)",
        tw: "0px 2px 4px -1px rgba(175, 182, 201, 0.2)",
        btnshdw: "0 17px 20px -8px rgba(77, 91, 236, .231372549)",
        elevation1: "0px 12px 30px -2px rgba(58,75,116,0.14)",
        elevation2: "0px 24px 24px -12px rgba(0,0,0,0.05)",
        elevation3: "0px 24px 24px -12px rgba(99,91,255,0.15)",
        elevation4: "0px 12px 12px -6px rgba(0,0,0,0.15)",
      },

      /* ------------- Radii (new vars first) ------------- */
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        // originals
        tw: "12px",
        bb: "20px",
      },

      /* ----------------- Spacing ----------------- */
      gap: { 30: "30px" },
      padding: { 30: "30px" },
      margin: { 30: "30px" },

      /* ---------------- Font sizes ---------------- */
      fontSize: {
        13: "13px",
        15: "15px",
        17: "17px",
        22: "22px",
        28: "28px",
        34: "34px",
        40: "40px",
        44: "44px",
        50: "50px",
        56: "56px",
        64: "64px",
      },

      /* ----------------- Colour palette ----------------- */
      colors: {
        /* → second‑file palette (HSL‑vars) */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        saffron: {
          50: "#fef7ed",
          100: "#fdedd5",
          200: "#fbd6aa",
          300: "#f8b774",
          400: "#f4903c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },

        /* → originals (CSS‑vars) */
        cyan: {
          500: "var(--color-primary)",
          600: "var(--color-primary)",
          700: "var(--color-primary)",
        },
        // existing single‑token vars
        lightprimary: "var(--color-lightprimary)",
        lightsecondary: "var(--color-lightsecondary)",
        lightsuccess: "var(--color-lightsuccess)",
        lighterror: "var(--color-lighterror)",
        lightinfo: "var(--color-lightinfo)",
        lightwarning: "var(--color-lightwarning)",
        bordergray: "var(--color-bordergray)",
        lightgray: "var(--color-lightgray)",

        lighthover: "var(--color-lighthover)",
        surface: "var(--color-surface-ld)",
        sky: "var(--color-sky)",
        bodytext: "var(--color-bodytext)",
        dark: "var(--color-dark)",
        link: "var(--color-link)",
        darklink: "var(--color-darklink)",
        darkborder: "var(--color-darkborder)",
        darkgray: "var(--color-darkgray)",
        primaryemphasis: "var(--color-primary-emphasis)",
        secondaryemphasis: "var(--color-secondary-emphasis)",
        warningemphasis: "var(--color-warning-emphasis)",
        erroremphasis: "var(--color-error-emphasis)",
        successemphasis: "var(--color-success-emphasis)",
        infoemphasis: "var(--color-info-emphasis)",
        darkmuted: "var(--color-darkmuted)",
      },

      /* ------------- Animations (new) ------------- */
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },

  plugins: [flowbitePlugin, tailwindcssAnimate],
} satisfies Config;

export default config;
