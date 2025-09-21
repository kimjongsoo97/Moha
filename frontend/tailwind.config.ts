/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Pretendard", "-apple-system", "BlinkMacSystemFont", "system-ui", "Roboto", "Helvetica Neue", "Noto Sans KR", "sans-serif"],
      },
      colors: {
        "custom-red": "#ee4f4f",
        popcorn: "#fff7df",
        "custom-sky": "#75caff",
        "custom-blue": "#2f449a",
        "custom-black": "#171717",
        "custom-darkgray": "#888",
        "custom-lightgray": "#d6d6d6",
        navbar: "#f5f5f5",

        // gray
        "grayscale-10": "#f5f5f5",
        "grayscale-20": "#efefef",
        "grayscale-30": "#d6d6d6",
        "grayscale-40": "#888888",
        "grayscale-50": "#4e4e4e",
        "black-100": "#171717",

        //hover 옵션 색상
        "custom-skyhover": "#4da6ff",
        "custom-bluehover": "#1f2d73",
        "custom-redhover": "#d63636",
        "custom-secondary": "#8290CA",

        // 선택 태그 색상
        "custom-tag": "#f7a7a7",
        question: "#DBF4FF",

        // 'colorName':'#rgb',
      },
    },
  },
  plugins: [],
};
