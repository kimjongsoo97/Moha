
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
}

export default function CompatibilityPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResult, setSearchResult] = useState<UserProfile | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // 목업 사용자 데이터
  const mockUsers: { [key: string]: UserProfile } = {
    'test@example.com': {
      nickname: '영화마니아박씨',
      email: 'test@example.com',
      profileImage: 'https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20bright%20smile%20and%20casual%20clothing%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend1&orientation=squarish',
      hashtags: ['#액션러버', '#코미디팬', '#해외영화선호']
    },
    'friend@example.com': {
      nickname: '시네마틱이',
      email: 'friend@example.com', 
      profileImage: 'https://readdy.ai/api/search-image?query=cheerful%20young%20korean%20person%20profile%20photo%20with%20warm%20expression%20and%20modern%20style%2C%20professional%20headshot%20with%20clean%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend2&orientation=squarish',
      hashtags: ['#인디영화', '#다큐멘터리', '#예술영화']
    }
  };

  const handleSearch = () => {
    if (!searchEmail.trim()) return;
    
    setIsSearching(true);
    setNotFound(false);
    setSearchResult(null);

    // 검색 시뮬레이션
    setTimeout(() => {
      const user = mockUsers[searchEmail.toLowerCase()];
      if (user) {
        setSearchResult(user);
      } else {
        setNotFound(true);
      }
      setIsSearching(false);
    }, 1000);
  };

  const handleProfileClick = () => {
    if (searchResult) {
      navigate(`/friend/profile`, { state: { user: searchResult } });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 페이지 제목 */}
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-8">친구와 궁합보기</h1>

        {/* 검색 영역 */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="mb-4">
            <div className="relative">
              <input
                type="email"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="친구의 이메일을 입력하세요"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              <button
                onClick={handleSearch}
                disabled={isSearching}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSearching ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <i className="ri-search-line text-sm"></i>
                )}
              </button>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 text-center">
            친구의 이메일로 검색하여 영화 취향 궁합을 확인해보세요!<br/>
            <span className="text-blue-600">예시: test@example.com</span>
          </p>
        </div>

        {/* 검색 결과 */}
        <div className="mb-8">
          {searchResult && (
            <div 
              onClick={handleProfileClick}
              className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
                  <img 
                    src={searchResult.profileImage}
                    alt="프로필"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{searchResult.nickname}</h3>
                  <p className="text-sm text-gray-600 mb-3">{searchResult.email}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {searchResult.hashtags.map((tag, index) => (
                      <span key={index} className="text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="w-6 h-6 flex items-center justify-center text-gray-400">
                  <i className="ri-arrow-right-s-line"></i>
                </div>
              </div>
            </div>
          )}

          {notFound && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <p className="text-red-600">존재하지 않는 사용자입니다</p>
            </div>
          )}
        </div>

        {/* 사용 가이드 */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">사용법</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• 친구의 이메일을 정확히 입력하세요</li>
            <li>• 검색된 친구를 클릭하면 프로필을 볼 수 있습니다</li>
            <li>• 궁합 분석 결과를 확인해보세요</li>
          </ul>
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
