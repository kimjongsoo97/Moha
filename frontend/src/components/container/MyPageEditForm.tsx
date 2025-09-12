import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FilterBar from '../section/FilterBar';
import Button from '../common/Button';
import Input from '../common/Input';

interface MyPageEditFormProps {
  // Add any props needed from MypageEdit.tsx if they are not passed directly
}

export default function MyPageEditForm() {
  const navigate = useNavigate();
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

  const handleHashtagToggle = (hashtag: string) => {
    if (activeHashtags.includes(hashtag)) {
      setActiveHashtags(activeHashtags.filter(tag => tag !== hashtag));
    } else {
      setActiveHashtags([...activeHashtags, hashtag]);
    }
  };

  return (
    <>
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
        <Input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="닉네임을 입력하세요"
        />
      </div>

      {/* 이메일 */}
      <div className="mb-6">
        <Input
          type="email"
          value={userProfile.email}
          disabled
        />
      </div>

      {/* 활성 해시태그 */}
      <FilterBar
        genres={availableHashtags}
        selectedGenres={activeHashtags}
        onGenreClick={handleHashtagToggle}
      />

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
        <Button
          onClick={handleSave}
          text="저장하기"
          variant="primary"
          className="font-bold py-4 px-6 rounded-full"
        />
        
        <div className="flex space-x-3">
          <Button
            onClick={handleChangePassword}
            text="비밀번호 변경하기"
            variant="secondary"
          className="w-auto font-bold py-4 px-6 rounded-full"
            // className="w-auto flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium"
          />
          
          <Button
            onClick={handleDeleteAccount}
            text="탈퇴하기"
            variant="danger"
          className="w-auto font-bold py-4 px-6 rounded-full"
            // className="w-auto flex-1 bg-red-50 text-red-600 hover:bg-red-100 font-medium"
          />
        </div>
      </div>
    </>
  );
}
