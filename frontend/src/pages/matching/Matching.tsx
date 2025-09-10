// frontend/src/pages/matching/Matching.tsx

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import FriendSearchSection from '../../components/section/FriendSearchSection';
import FriendSearchResultSection from '../../components/section/FriendSearchResultSection';
import FriendSearchGuideSection from '../../components/section/FriendSearchGuideSection';

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
}

/**
 * 친구와 궁합을 보는 페이지입니다.
 * FriendSearchSection.tsx
 * FriendSearchResultSection.tsx
 * FriendSearchGuideSection.tsx
 */
export default function CompatibilityPage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // URL에서 쿼리 파라미터 읽기
  const searchParams = new URLSearchParams(location.search);
  const queryEmail = searchParams.get('query') || '';
  
  const [searchEmail, setSearchEmail] = useState(queryEmail);
  const [searchResult, setSearchResult] = useState<UserProfile | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // TODO : 목업 데이터 -> 백엔드 API 호출 데이터로 변경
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

  // URL 쿼리 파라미터가 있을 때 자동 검색 실행
  useEffect(() => {
    if (queryEmail) {
      setSearchEmail(queryEmail);
      handleSearchWithEmail(queryEmail);
    }
  }, [queryEmail]);

  const handleSearchWithEmail = (email: string) => {
    if (!email.trim()) return;
    
    setIsSearching(true);
    setNotFound(false);
    setSearchResult(null);

    // 검색 시뮬레이션
    setTimeout(() => {
      const user = mockUsers[email.toLowerCase()];
      if (user) {
        setSearchResult(user);
      } else {
        setNotFound(true);
      }
      setIsSearching(false);
    }, 1000);
  };

  const handleSearch = () => {
    if (!searchEmail.trim()) return;
    
    // URL 업데이트
    navigate(`/matching?query=${encodeURIComponent(searchEmail)}`);
    
    // TODO : 검색 시 유효성 검사 유틸함수 실행하기
    // 검색 실행
    handleSearchWithEmail(searchEmail);
  };

  const handleProfileClick = () => {
    if (searchResult) {
      // 쿼리 파라미터로 사용자 이메일 전달
      navigate(`/matching/profile?user=${encodeURIComponent(searchResult.email)}`);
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
        <FriendSearchSection
          searchEmail={searchEmail}
          setSearchEmail={setSearchEmail}
          onSearch={handleSearch}
          onKeyPress={handleKeyPress}
          isSearching={isSearching}
        />

        {/* 검색 결과 */}
        <FriendSearchResultSection
          searchResult={searchResult}
          notFound={notFound}
          onProfileClick={handleProfileClick}
        />

        {/* 사용 가이드 */}
        <FriendSearchGuideSection />
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
