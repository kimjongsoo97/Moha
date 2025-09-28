import api from "@/apis";

const BASE_URL="/v1/movies"
export async function getMovieList(page: number = 0, size: number = 20) {
  return api.get(`${BASE_URL}`, {
    params: { page, size },
  });
}

// 영화 상세정보 불러오기
export async function getMovieDetail(movieId: number) {
  return api.get(`${BASE_URL}/detail/${movieId}`);
}

export async function getFavoriteMovieList(page: number = 0, size: number = 20){
    return api.get(`${BASE_URL}/trending/wishlist`,{
    params: { page, size },
  });
}


export async function getRatingList(page: number = 0, size: number = 20){
    return api.get(`${BASE_URL}/trending/rating`,{
    params: { page, size },
  });
}

// 영화 검색
export async function getSearch(keyword:string,page:number){
    return api.get(`${BASE_URL}/search`,{
        params:{keyword,page}
    });
  }