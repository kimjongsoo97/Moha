import api from "@/apis";


// 타입 정의
export interface SignupPayload {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
  type: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * 회원가입
 */
export async function signup(data: SignupPayload) {
  return api.post("/v1/auth/signup", data);
}

// 닉네임 중복 확인
export async function checkNickname(nickname: string) {
  return api.get(`/v1/auth/nickname`, {
    params: { value: nickname },
  });
}

/**
 * 로그인
 */
export async function login(data: LoginPayload) {
  return api.post("/v1/auth/login", data);
}

/**
 * 구글 OAuth 로그인 리다이렉트
 */
export function redirectToGoogleLogin() {
  const googleLoginURL = "/v1/oauth/google/login";
  window.location.href = `${import.meta.env.VITE_API_URL}${googleLoginURL}`;
}

/**
 * 로그아웃
 */
export async function logout() {
  return api.post("/v1/auth/logout");
}

export async function checkEmail(email:string){
  return api.get("/v1/auth/email",{params:{value:email}})
}