// frontend/src/components/common/FriendSearchBar.tsx

interface FriendSearchBarProps {
  searchEmail: string;
  setSearchEmail: (email: string) => void;
  onSearch: () => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  isSearching: boolean;
  placeholder?: string;
  className?: string;
}

/**
 * 친구 검색을 위한 이메일 입력 바 컴포넌트
 * 
 * @description
 * 친구의 이메일을 입력하고 검색할 수 있는 입력 필드와 검색 버튼을 제공합니다.
 * 검색 중일 때는 로딩 스피너를 표시하고 버튼을 비활성화합니다.
 * 
 * @features
 * - 이메일 입력 필드
 * - 검색 버튼 (아이콘 또는 로딩 스피너)
 * - 엔터키 검색 지원
 * - 검색 중 버튼 비활성화
 * - 커스터마이징 가능한 플레이스홀더
 * 
 * @param {string} searchEmail - 현재 입력된 이메일 값
 * @param {function} setSearchEmail - 이메일 상태 업데이트 함수
 * @param {function} onSearch - 검색 실행 함수
 * @param {function} onKeyPress - 키보드 이벤트 핸들러
 * @param {boolean} isSearching - 검색 중 상태
 * @param {string} [placeholder='친구의 이메일을 입력하세요'] - 입력 필드 플레이스홀더
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 친구 검색 바 컴포넌트
 */
export default function FriendSearchBar({
  searchEmail,
  setSearchEmail,
  onSearch,
  onKeyPress,
  isSearching,
  placeholder = '친구의 이메일을 입력하세요',
  className = ''
}: FriendSearchBarProps) {
  return (
    <div className={`relative ${className}`}>
      <input
        type="email"
        value={searchEmail}
        onChange={(e) => setSearchEmail(e.target.value)}
        onKeyPress={onKeyPress}
        placeholder={placeholder}
        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
      />
      <button
        onClick={onSearch}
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
  );
}
