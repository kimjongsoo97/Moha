/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors:{
          'custom-red':'#ee4f4f',
          'popcorn':'#fff7df',
          'custom-sky':'#75caff',
          'custom-blue':'#2f449a',
          'custom-black':'#171717',
          'custom-darkgray':'#888',
          'custom-lightgray':'#d6d6d6',
          'navbar':'#f5f5f5',
          // 'colorName':'#rgb',

        },
      },
    },
    plugins: [],
  }