
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';

export default function DeleteAccount() {
  const navigate = useNavigate();
  const location = useLocation();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleBack = () => {
    navigate('/mypage/edit');
  };

  const handleDeleteAccount = () => {
    if (!password) {
      alert('비밀번호를 입력해주세요.');
      return;
    }
    
    if (!confirmDelete) {
      alert('탈퇴 확인을 체크해주세요.');
      return;
    }
    
    // 계정 삭제 확인
    const finalConfirm = window.confirm(
      '정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.'
    );
    
    if (finalConfirm) {
      // 계정 삭제 로직
      alert('계정이 성공적으로 삭제되었습니다.');
      navigate('/');
    }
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
        <h1 className="text-xl font-bold text-center mb-8">계정 탈퇴</h1>

        <div className="max-w-md mx-auto">
          {/* 경고 메시지 */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                <i className="ri-error-warning-line text-red-500"></i>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-900 mb-1">계정 탈퇴 시 주의사항</h3>
                <ul className="text-xs text-red-700 space-y-1">
                  <li>• 모든 개인 정보가 삭제됩니다</li>
                  <li>• 평점 및 리뷰 데이터가 모두 삭제됩니다</li>
                  <li>• 찜한 영화 목록이 삭제됩니다</li>
                  <li>• 삭제된 데이터는 복구할 수 없습니다</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 비밀번호 입력 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
              비밀번호 확인
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                placeholder="계정 탈퇴를 위해 비밀번호를 입력하세요"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <i className={`ri-eye-${showPassword ? 'line' : 'off-line'} text-gray-400`}></i>
              </button>
            </div>
          </div>

          {/* 확인 체크박스 */}
          <div className="mb-8">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.checked)}
                className="mt-1"
              />
              <span className="text-sm text-gray-700 leading-relaxed">
                위 주의사항을 모두 확인했으며, 계정 탈퇴에 동의합니다. 
                삭제된 데이터는 복구할 수 없음을 이해합니다.
              </span>
            </label>
          </div>

          {/* 탈퇴 버튼 */}
          <div className="space-y-3">
            <button
              onClick={handleDeleteAccount}
              disabled={!password || !confirmDelete}
              className={`w-full py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer transition-colors ${
                password && confirmDelete
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              계정 탈퇴하기
            </button>
            
            <button
              onClick={handleBack}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-gray-200 transition-colors"
            >
              취소
            </button>
          </div>

          {/* 도움말 */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              계정 탈퇴에 문제가 있으시면 고객센터로 문의해주세요.
            </p>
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
