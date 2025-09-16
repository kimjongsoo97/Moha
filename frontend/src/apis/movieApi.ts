import api from "@/apis";

const BASE_URL="/v1/movies"
export async function getMovieList(page: number = 0, size: number = 20) {
  return api.get(`${BASE_URL}`, {
    params: { page, size },
  });
}

export async function getMovieDetail(movieId: number) {
  return api.get(`${BASE_URL}/detail/${movieId}`);
}