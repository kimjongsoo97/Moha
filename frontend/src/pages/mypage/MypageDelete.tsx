// frontend/src/pages/mypage/MypageDelete.tsx

import PageHeader from '../../components/layout/PageHeader';
import DeleteForm from '../../components/container/DeleteForm';
import { useLocation } from "react-router-dom";

/**
 * 회원 탈퇴 페이지
 * @returns {JSX.Element} 회원 탈퇴 페이지 컴포넌트
 */
export default function DeleteAccount() {
  const location = useLocation();
  const { email } = (location.state || {}) as { email?: string }; // email 값 추출
  return (
    <div className="min-h-screen bg-white w-full">
      <PageHeader title="회원 탈퇴" />
      <div className="w-full mx-auto px-4 pt-[76px] pb-6">
        <DeleteForm email={email ?? ""} />
      </div>
    </div>
  );
}
