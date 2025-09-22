// frontend/src/pages/mypage/MypageDelete.tsx

import PageHeader from '../../components/layout/PageHeader';
import DeleteForm from '../../components/container/DeleteForm';

/**
 * 회원 탈퇴 페이지
 * @returns {JSX.Element} 회원 탈퇴 페이지 컴포넌트
 */
export default function DeleteAccount() {
  return (
    <div className="min-h-screen bg-white w-full">
      <PageHeader title="회원 탈퇴" />
      <div className="w-full mx-auto px-4 pt-[76px] pb-6">
        <DeleteForm />
      </div>
    </div>
  );
}
