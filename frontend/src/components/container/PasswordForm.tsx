import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import Input from '../common/Input';

export default function PasswordForm() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert('모든 필드를 입력해주세요.');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      alert('새 비밀번호가 일치하지 않습니다.');
      return;
    }
    
    if (newPassword.length < 8) {
      alert('새 비밀번호는 8자 이상이어야 합니다.');
      return;
    }
    
    // 비밀번호 변경 로직
    alert('비밀번호가 성공적으로 변경되었습니다.');
    navigate('/mypage');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 relative">
      {/* 페이지 제목 */}
      <h1 className="text-xl font-bold text-center mb-8">비밀번호 변경</h1>

      <div className="max-w-md mx-auto">
        <p className="text-gray-600 text-sm mb-6 text-center">
          보안을 위해 현재 비밀번호를 확인한 후 새 비밀번호를 설정해주세요.
        </p>

        <div className="space-y-4">
          {/* 현재 비밀번호 */}
          <Input
            type="password"
            name="currentPassword"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="현재 비밀번호를 입력하세요"
          />

          {/* 새 비밀번호 */}
          <Input
            type="password"
            name="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="새 비밀번호를 입력하세요 (8자 이상)"
          />

          {/* 새 비밀번호 확인 */}
          <Input
            type="password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="새 비밀번호를 다시 입력하세요"
          />
        </div>

        <div className="mt-8">
          <Button
            onClick={handleChangePassword}
            text="변경하기"
            variant="primary"
          className="font-bold py-4 px-6 rounded-full"
          />
        </div>

        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-900 mb-2 text-center">비밀번호 요구사항</h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• 8자 이상 입력</li>
            <li>• 영문, 숫자, 특수문자 조합 권장</li>
            <li>• 이전 비밀번호와 다른 비밀번호 사용</li>
          </ul>
        </div>
      </div>
    </div>
  );
}