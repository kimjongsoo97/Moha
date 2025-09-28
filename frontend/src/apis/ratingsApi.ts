import api from "@/apis";

const BASE_URL = "/v1/ratings";

//별점 정보 저장
export async function postRatings(moiveId: number, rating: number) {
  return api.post(`${BASE_URL}/${moiveId}`, { rating });
}

export async function getRatedList(size: number = 20, cursor?: string) {
  return api.get(`${BASE_URL}/me`, {
    params: {
      size, // 가져올 아이템 개수
      ...(cursor && { cursor }), // cursor 있을 때만 파라미터에 추가
    },
  });
}
