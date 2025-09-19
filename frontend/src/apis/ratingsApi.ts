import api from '@/apis'

const BASE_URL='/v1/ratings'

//별점 정보 저장
export async function postRatings(moiveId:number,rating:number){
    return api.post(`${BASE_URL}/${moiveId}`,{rating})
}

export async function getList(page: number = 0, size: number = 20){
    return api.get(`${BASE_URL}/me`,{
    params: { page, size },
  });
}