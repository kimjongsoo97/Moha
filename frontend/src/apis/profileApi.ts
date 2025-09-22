import api from "@/apis";

const BASE_URL="/v1/profiles/me"

//내 프로필 조회
export async function getMyProfile() {
    return api.get(`${BASE_URL}`);
}


//내 프로필 재분석
export async function analysisProfile() {
    return api.post(`${BASE_URL}/analysis`);
}
