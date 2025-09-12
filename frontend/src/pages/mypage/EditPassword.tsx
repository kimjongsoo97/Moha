// frontend/src/pages/mypage/EditPassword.tsx

import PageHeader from '../../components/common/PageHeader';
import PasswordForm from '../../components/container/PasswordForm';


/**
 * 비밀번호를 변경하는 페이지입니다.
 */
export default function ChangePassword() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader title="비밀번호 변경" />
      <div className="max-w-2xl mx-auto px-4 pt-[76px] pb-6">
        <PasswordForm />
      </div>
    </div>
  );
}
