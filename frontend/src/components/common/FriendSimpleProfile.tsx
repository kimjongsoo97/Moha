// frontend/src/components/common/FriendSimpleProfile.tsx
import Button from "../common/Button";
import { useNavigate } from 'react-router-dom';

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
  className = "",
}: FriendSimpleProfileProps) {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate(`/matching/profile?user=${encodeURIComponent(user.email)}`);
  };

  return (
    <div
      className={`bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow ${className}`}
    >
      {/* 이미지 + 닉네임/이메일 */}
      <div className="flex items-center mb-5">
        <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
          <img
            src={user.profileImage}
            alt="프로필"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex-1 ml-6">
          <h3 className="text-xl font-semibold text-gray-900">
            {user.nickname}
          </h3>
          <p className="text-sm text-gray-500 mt-2">{user.email}</p>
        </div>
      </div>

      {/* 해시태그 */}
      <div className="flex flex-wrap gap-3 mb-6">
        {user.hashtags.map((tag, index) => (
          <span
            key={index}
            className="text-custom-red text-sm bg-red-100 px-3 py-1.5 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* 버튼 */}
      <Button
        onClick={handleButtonClick}
        text="프로필 확인하기"
        className="w-full bg-red-500 text-white hover:bg-red-600 py-3 text-base"
      />
    </div>
  );
}