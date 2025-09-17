import api from '@/apis'

const BASE_URL="/v1/wishlist"

export async function getWishlist(size: number = 20, cursor?: string) {
  return api.get(`${BASE_URL}/me`, {
    params: {
      size,              // 가져올 아이템 개수
      ...(cursor && { cursor }) // cursor 있을 때만 파라미터에 추가
    }
  });
}
export async function addWish(movieId:number){
    return api.post(`${BASE_URL}/${movieId}`)
}
export async function deleteWish(movieId:number){
    return api.delete(`${BASE_URL}/${movieId}`)

}