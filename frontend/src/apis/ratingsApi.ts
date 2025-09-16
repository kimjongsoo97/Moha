import api from '@/apis'

const BASE_URL='/v1/ratings'

export async function postRatings(tmdbMoiveId:number,rating:number){
    return api.post(`${BASE_URL}/${tmdbMoiveId}`,{rating})
}
export async function getList(page: number = 0, size: number = 20){
    return api.get(`${BASE_URL}/me`,{
    params: { page, size },
  });
}