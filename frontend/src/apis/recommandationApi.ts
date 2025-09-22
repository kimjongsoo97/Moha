import api from '@/apis'

const BASE_URL="/v1/recommendation"

export async function getLevel(){
    return api.get(`${BASE_URL}`)
}

export async function postComment(comment:String){
    return api.post(`${BASE_URL}/me`,{comment})
}