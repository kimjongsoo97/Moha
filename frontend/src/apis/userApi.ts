import api from "@/apis";


export async function getProfile() {
  return api.get("/v1/users/me");
}

export async function patchProfile(payload: {
  nickname?: string;
  hashtags?: Record<string, boolean>;
  showMyRating?: boolean;
}) {
  return api.patch("/v1/users/me", payload);
}
