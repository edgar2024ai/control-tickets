{
  "content": [
    "./src/**/*.{js,ts,jsx,tsx}",
    "../../shared/**/*.{js,ts,jsx,tsx}"
  ],
  "theme": {
    "extend": {
      "colors": {
        "background": "#000000",
        "foreground": "#FFFFFF",
        "primary": "#A3E635",
        "secondary": "#1A1A1A",
        "muted": "#2A2A2A",
        "accent": "#39FF14",
      },
      "animation": {
        "pulse-slow": "pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        " aurora-slow": "aurora 20s linear infinite",
      },
      "keyframes": {
        "aurora": {
          "0%, 100%": {
            "background-position": "50% 50%",
          },
          "50%": {
            "background-position": "50% 100%",
          },
        },
      }
    },
    "plugins": [
      require("tailwindcss-animate"),
      require("tailwindcss-scrollbar-hide"),
    ],
  },
  "themeProvider": true,
}
