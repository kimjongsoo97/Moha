
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';

export default function EditProfile() {
  const navigate = useNavigate();
  const location = useLocation();
  const [nickname, setNickname] = useState('영화광김씨');
  const [availableHashtags] = useState([
    '#로맨스러버', '#스릴러매니아', '#한국영화파', '#액션파', '#코미디킹', 
    '#드라마퀸', '#판타지러버', '#SF매니아', '#애니메이션팬', '#독립영화파'
  ]);
  const [activeHashtags, setActiveHashtags] = useState(['#로맨스러버', '#스릴러매니아', '#한국영화파']);
  const [showFavoriteMovies, setShowFavoriteMovies] = useState(true);

  const userProfile = {
    profileImage: 'https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20warm%20smile%20and%20natural%20lighting%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=editprofile1&orientation=squarish',
    email: 'moviefan@example.com'
  };

  const handleBack = () => {
    navigate('/mypage');
  };

  const handleHashtagToggle = (hashtag: string) => {
    if (activeHashtags.includes(hashtag)) {
      setActiveHashtags(activeHashtags.filter(tag => tag !== hashtag));
    } else {
      setActiveHashtags([...activeHashtags, hashtag]);
    }
  };

  const handleSave = () => {
    // 저장 로직
    navigate('/mypage');
  };

  const handleChangePassword = () => {
    navigate('/mypage/editPassword');
  };

  const handleDeleteAccount = () => {
    navigate('/mypage/delete');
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
        <h1 className="text-xl font-bold text-center mb-8">내 정보 수정하기</h1>

        {/* 프로필 이미지 */}
        <div className="mb-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden">
              <img 
                src={userProfile.profileImage}
                alt="프로필"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* 닉네임 */}
        <div className="mb-6">
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm text-center"
            placeholder="닉네임을 입력하세요"
          />
        </div>

        {/* 이메일 */}
        <div className="mb-6">
          <input
            type="email"
            value={userProfile.email}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm text-center"
          />
        </div>

        {/* 활성 해시태그 */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {availableHashtags.map((hashtag) => (
              <button
                key={hashtag}
                onClick={() => handleHashtagToggle(hashtag)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors ${
                  activeHashtags.includes(hashtag)
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                }`}
              >
                {hashtag}
              </button>
            ))}
          </div>
        </div>

        {/* 좋아하는 영화 공개 설정 */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <span className="mr-3 text-sm text-gray-700">내가 좋아하는 영화 공개</span>
            <button
              onClick={() => setShowFavoriteMovies(!showFavoriteMovies)}
              className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${
                showFavoriteMovies ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                showFavoriteMovies ? 'translate-x-7' : 'translate-x-1'
              }`}></div>
            </button>
            <span className="ml-3 text-sm text-gray-700">
              {showFavoriteMovies ? '공개' : '비공개'}
            </span>
          </div>
        </div>

        {/* 버튼들 */}
        <div className="space-y-3">
          <button
            onClick={handleSave}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
          >
            저장하기
          </button>
          
          <div className="flex space-x-3">
            <button
              onClick={handleChangePassword}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-gray-200 transition-colors"
            >
              비밀번호 변경하기
            </button>
            
            <button
              onClick={handleDeleteAccount}
              className="flex-1 bg-red-50 text-red-600 py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-red-100 transition-colors"
            >
              탈퇴하기
            </button>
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
