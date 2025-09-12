// frontend/src/components/container/PasswordForm.tsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

export default function PasswordForm() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

      <div className="max-w-md mx-auto">

        <div className="space-y-8">
          {/* 현재 비밀번호 */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 font-medium">현재 비밀번호</label>
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                name="currentPassword"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full py-3 px-0 text-xl bg-transparent border-0 border-b-2 border-gray-200 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors"
                placeholder="현재 비밀번호를 입력해주세요"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <i className={`ri-eye-${showCurrentPassword ? 'line' : 'off-line'} text-xl`}></i>
              </button>
            </div>
          </div>

          {/* 새 비밀번호 */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 font-medium">새 비밀번호</label>
            <div className="relative">
              <input
                type={newPassword ? 'password' : 'password'}
                name="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full py-3 px-0 text-xl bg-transparent border-0 border-b-2 border-gray-200 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors"
                placeholder="새 비밀번호를 입력해주세요"
              />
              <button
                type="button"
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <i className="ri-eye-off-line text-xl"></i>
              </button>
            </div>
          </div>

          {/* 비밀번호 확인 */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 font-medium">비밀번호 확인</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full py-3 px-0 text-xl bg-transparent border-0 border-b-2 border-gray-200 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors"
                placeholder="비밀번호를 한 번 더 입력해주세요"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <i className={`ri-eye-${showConfirmPassword ? 'line' : 'off-line'} text-xl`}></i>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Button
            onClick={handleChangePassword}
            text="변경하기"
            variant="primary"
          className="font-bold py-4 px-6 rounded-full"
          />
        </div>

        {/* <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-900 mb-2 text-center">비밀번호 요구사항</h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• 8자 이상 입력</li>
            <li>• 영문, 숫자, 특수문자 조합 권장</li>
            <li>• 이전 비밀번호와 다른 비밀번호 사용</li>
          </ul>
        </div> */}
      </div>
    </div>
  );
}