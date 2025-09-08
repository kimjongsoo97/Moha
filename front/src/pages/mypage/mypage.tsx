
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';

export default function MyPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const userProfile = {
    profileImage: 'https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20warm%20smile%20and%20natural%20lighting%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=profile1&orientation=squarish',
    nickname: '영화광김씨'
  };

  const handleMyProfile = () => {
    navigate('/mypage/profile');
  };

  const handleEditProfile = () => {
    navigate('/mypage/edit');
  };

  const handleWishlist = () => {
    navigate('/mypage/wishlist');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* 사용자 프로필 정보 */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-24 h-24 bg-gray-200 rounded-full overflow-hidden mb-4">
            <img 
              src={userProfile.profileImage}
              alt="프로필"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <h2 className="text-xl font-bold text-gray-900">{userProfile.nickname}</h2>
        </div>

        {/* 메뉴 버튼들 */}
        <div className="space-y-4">
          <button
            onClick={handleMyProfile}
            className="w-full bg-gray-50 hover:bg-gray-100 text-gray-900 py-6 rounded-lg font-medium text-lg whitespace-nowrap cursor-pointer transition-colors border border-gray-200"
          >
            마이 프로필
          </button>
          
          <button
            onClick={handleEditProfile}
            className="w-full bg-gray-50 hover:bg-gray-100 text-gray-900 py-6 rounded-lg font-medium text-lg whitespace-nowrap cursor-pointer transition-colors border border-gray-200"
          >
            개인 정보 수정
          </button>
          
          <button
            onClick={handleWishlist}
            className="w-full bg-gray-50 hover:bg-gray-100 text-gray-900 py-6 rounded-lg font-medium text-lg whitespace-nowrap cursor-pointer transition-colors border border-gray-200"
          >
            찜 목록 보기
          </button>
        </div>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
