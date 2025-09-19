import api from '@/apis'

const BASE_URL= "/v1/chemistry"

export async function getEmail(email:string){
    return api.get(`${BASE_URL}/search`,{params:{ email }})
}

export async function getProfile(email:string){
    return api.get(`${BASE_URL}/profile`,{params:{ email }})
}
export async function postChemistry(email: string, comment: string) {
  return api.post(`${BASE_URL}/match`, {
    email,
    comment,
  });
}