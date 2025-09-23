import axios from "axios";

// 기본 인스턴스
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // 쿠키 자동 포함 (운영 대비용, 개발에선 영향 X)
});

// // 요청 인터셉터: 토큰이 있으면 Authorization 헤더에 추가
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("AT");
//   // console.log("🔑 axios 요청 토큰:", token);
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      alert("로그인 후 이용가능한 서비스입니다.");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;

