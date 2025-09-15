import api from "@/apis";

export async function getProfile() {
  return api.post("/v1/users/me");
}