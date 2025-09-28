// 온보딩 API 모듈
import api from "@/apis";

export type OnboardingStatus = "GUEST" | "CREATE" | "UPDATE";

const BASE_URL = "/v1/onboarding";

// 온보딩 상태 조회 (로그인 필요)
export async function getOnboardingStatus() {
  return api.get(`${BASE_URL}`);
}

// 결과 저장(POST 전용) 바디
export interface OnboardingPostBody {
  type: string;              // 필수
  profileUrl: string;        // 필수
  hashtag?: string[];        // CREATE(POST)에서만 보냄
  oneLiner: string;         // 필수로 변경 (백엔드 @NotBlank)
  userGenre?: string[];         // CREATE(POST)에서만 보냄
}

// 결과 수정(PUT 전용) 바디
export interface OnboardingUpdateBody {
  type: string;              // 필수
  profileUrl: string;        // 필수
}

// CREATE일 때만 호출
export async function postOnboardingResult(data: OnboardingPostBody) {
  return api.post(`${BASE_URL}/result/me`, data, {
    // Authorization 헤더는 보통 axios 인스턴스 인터셉터에서 자동 주입됨
    // 필요하면 아래 주석 해제해서 직접 넣어도 됨
    // headers: { Authorization: `Bearer ${token}` }
  });
}

// UPDATE일 때만 호출
export async function putOnboardingResult(data: OnboardingUpdateBody) {
  return api.put(`${BASE_URL}/result/me`, data);
}
