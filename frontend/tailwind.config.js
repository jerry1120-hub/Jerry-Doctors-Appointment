// tailwind.config.js
import { defineConfig } from 'tailwindcss'

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        'primary':'#4b55b6ff'
        },

        gridTemplateColumns:{
          'auto':'repeat (auto-fill, minmax(200px,1fr))'
        }
    },

  },
  plugins: [],
})

