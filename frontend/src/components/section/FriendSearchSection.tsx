// frontend/src/components/section/FriendSearchSection.tsx

import FriendSearchBar from '../common/FriendSearchBar';

interface FriendSearchSectionProps {
  searchEmail: string;
  setSearchEmail: (email: string) => void;
  onSearch: () => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  isSearching: boolean;
  className?: string;
}

/**
 * 친구 검색을 위한 전체 섹션 컴포넌트
 * 
 * @description
 * 친구 검색 바와 안내 메시지를 포함한 완전한 검색 섹션을 제공합니다.
 * 회색 배경의 카드 형태로 구성되어 있으며, 검색 방법에 대한 가이드를 포함합니다.
 * 
 * @features
 * - FriendSearchBar 컴포넌트 포함
 * - 검색 방법 안내 메시지
 * - 예시 이메일 주소 표시
 * - 회색 배경의 카드 디자인
 * - 반응형 레이아웃
 * 
 * @param {string} searchEmail - 현재 입력된 이메일 값
 * @param {function} setSearchEmail - 이메일 상태 업데이트 함수
 * @param {function} onSearch - 검색 실행 함수
 * @param {function} onKeyPress - 키보드 이벤트 핸들러
 * @param {boolean} isSearching - 검색 중 상태
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 친구 검색 섹션 컴포넌트
 */
export default function FriendSearchSection({
  searchEmail,
  setSearchEmail,
  onSearch,
  onKeyPress,
  isSearching,
  className = ''
}: FriendSearchSectionProps) {
  return (
    <div className={`bg-gray-50 rounded-lg p-6 mb-6 ${className}`}>
      <div className="mb-4">
        <FriendSearchBar
          searchEmail={searchEmail}
          setSearchEmail={setSearchEmail}
          onSearch={onSearch}
          onKeyPress={onKeyPress}
          isSearching={isSearching}
        />
      </div>
      
      <p className="text-sm text-gray-600 text-center">
        친구의 이메일로 검색하여 영화 취향 궁합을 확인해보세요!<br/>
        <span className="text-blue-600">예시: test@example.com</span>
      </p>
    </div>
  );
}
