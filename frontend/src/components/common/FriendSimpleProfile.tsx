// frontend/src/components/common/FriendSimpleProfile.tsx

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
}

interface FriendSimpleProfileProps {
  user: UserProfile;
  onClick?: () => void;
  className?: string;
}

/**
 * 친구의 간단한 프로필 카드 컴포넌트
 * 
 * @description
 * 검색된 친구의 기본 정보를 표시하는 프로필 카드입니다.
 * 프로필 이미지, 닉네임, 이메일, 해시태그를 포함하며 클릭 가능합니다.
 * 
 * @features
 * - 프로필 이미지 표시 (원형)
 * - 닉네임과 이메일 정보
 * - 해시태그 태그들
 * - 클릭 가능한 카드 디자인
 * - 호버 효과 (그림자)
 * - 화살표 아이콘
 * 
 * @param {UserProfile} user - 친구 프로필 정보 객체
 * @param {function} [onClick] - 카드 클릭 시 실행할 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 친구 간단 프로필 컴포넌트
 */
export default function FriendSimpleProfile({
  user,
  onClick,
  className = ''
}: FriendSimpleProfileProps) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow ${className}`}
    >
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
          <img 
            src={user.profileImage}
            alt="프로필"
            className="w-full h-full object-cover object-top"
          />
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{user.nickname}</h3>
          <p className="text-sm text-gray-600 mb-3">{user.email}</p>
          
          <div className="flex flex-wrap gap-1">
            {user.hashtags.map((tag, index) => (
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
  );
}
