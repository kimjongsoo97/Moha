
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';

export default function ChangePassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleBack = () => {
    navigate('/mypage/edit');
  };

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
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6 relative">
        {/* 뒤로가기 버튼 */}
        <button
          onClick={handleBack}
          className="absolute left-4 top-6 w-10 h-10 bg-black/10 rounded-full flex items-center justify-center cursor-pointer z-10"
        >
          <i className="ri-arrow-left-line text-gray-800 text-lg"></i>
        </button>

        {/* 페이지 제목 */}
        <h1 className="text-xl font-bold text-center mb-8">비밀번호 변경</h1>

        <div className="max-w-md mx-auto">
          <p className="text-gray-600 text-sm mb-6 text-center">
            보안을 위해 현재 비밀번호를 확인한 후 새 비밀번호를 설정해주세요.
          </p>

          {/* 현재 비밀번호 */}
          <div className="mb-4">
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm text-center"
                placeholder="현재 비밀번호를 입력하세요"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <i className={`ri-eye-${showCurrentPassword ? 'line' : 'off-line'} text-gray-400`}></i>
              </button>
            </div>
          </div>

          {/* 새 비밀번호 */}
          <div className="mb-4">
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm text-center"
                placeholder="새 비밀번호를 입력하세요 (8자 이상)"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <i className={`ri-eye-${showNewPassword ? 'line' : 'off-line'} text-gray-400`}></i>
              </button>
            </div>
          </div>

          {/* 새 비밀번호 확인 */}
          <div className="mb-6">
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm text-center"
                placeholder="새 비밀번호를 다시 입력하세요"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <i className={`ri-eye-${showConfirmPassword ? 'line' : 'off-line'} text-gray-400`}></i>
              </button>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={handleChangePassword}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
            >
              변경하기
            </button>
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

      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
