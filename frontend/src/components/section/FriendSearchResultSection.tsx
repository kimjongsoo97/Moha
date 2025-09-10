// frontend/src/components/section/FriendSearchResultSection.tsx

import FriendSimpleProfile from '../common/FriendSimpleProfile';

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
}

interface FriendSearchResultSectionProps {
  searchResult: UserProfile | null;
  notFound: boolean;
  onProfileClick: () => void;
  className?: string;
}

/**
 * 친구 검색 결과를 표시하는 섹션 컴포넌트
 * 
 * @description
 * 친구 검색 결과를 표시하는 섹션입니다.
 * 검색 성공 시 프로필 카드를, 실패 시 에러 메시지를 표시합니다.
 * 
 * @features
 * - 검색 성공 시: FriendSimpleProfile 컴포넌트 표시
 * - 검색 실패 시: 에러 메시지 표시
 * - 프로필 클릭 이벤트 처리
 * - 조건부 렌더링
 * - 반응형 레이아웃
 * 
 * @param {UserProfile | null} searchResult - 검색된 친구 프로필 정보 (null이면 표시 안함)
 * @param {boolean} notFound - 검색 실패 여부
 * @param {function} onProfileClick - 프로필 클릭 시 실행할 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 친구 검색 결과 섹션 컴포넌트
 */
export default function FriendSearchResultSection({
  searchResult,
  notFound,
  onProfileClick,
  className = ''
}: FriendSearchResultSectionProps) {
  return (
    <div className={`mb-8 ${className}`}>
      {searchResult && (
        <FriendSimpleProfile
          user={searchResult}
          onClick={onProfileClick}
        />
      )}

      {notFound && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-600">존재하지 않는 사용자입니다</p>
        </div>
      )}
    </div>
  );
}
