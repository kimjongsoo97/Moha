import api from "@/apis";

// 프로필 정보 불러오기 
export async function getProfile() {
  return api.get("/v1/users/me");
}

// 개인정보 수정
export async function patchProfile(payload: {
  nickname?: string;
  hashtags?: Record<string, boolean>;
  showMyRating?: boolean;
}) {
  return api.patch("/v1/users/me", payload);
}

// 비밀번호 변경
export async function changePassword(payload:{
  currentPassword: string;
  newPassword: string;
  newPasswordConfirm: string;
}){
  return api.put('/v1/users/me/password', payload);
}

// 회원 탈퇴
export async function deleteUser(){
  return api.delete('v1/users/me');
}