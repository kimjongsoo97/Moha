// frontend/src/pages/matching/Matching.tsx

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import FriendSearchResultSection from "../../components/section/FriendSearchResultSection";
import FriendSearchGuideSection from "../../components/section/FriendSearchGuideSection";
import SearchBar from "../../components/common/SearchBar";
import PageHeader from "../../components/layout/PageHeader";
import findFriendMoha from "../../assets/친구찾아모하.png";
import emptyMoha from "../../assets/없어모하.png";
import Button from "../../components/common/Button";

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
  const queryEmail = searchParams.get("query") || "";

  const [searchEmail, setSearchEmail] = useState(queryEmail);
  const [searchResult, setSearchResult] = useState<UserProfile | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // TODO : 목업 데이터 -> 백엔드 API 호출 데이터로 변경
  const mockUsers: { [key: string]: UserProfile } = {
    "test@example.com": {
      nickname: "영화마니아박씨",
      email: "test@example.com",
      profileImage:
        "https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20bright%20smile%20and%20casual%20clothing%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend1&orientation=squarish",
      hashtags: ["#액션러버", "#코미디팬", "#해외영화선호"],
    },
    "friend@example.com": {
      nickname: "시네마틱이",
      email: "friend@example.com",
      profileImage:
        "https://readdy.ai/api/search-image?query=cheerful%20young%20korean%20person%20profile%20photo%20with%20warm%20expression%20and%20modern%20style%2C%20professional%20headshot%20with%20clean%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend2&orientation=squarish",
      hashtags: ["#인디영화", "#다큐멘터리", "#예술영화"],
    },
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

    // 검색 실행
    handleSearchWithEmail(searchEmail);
  };

  const handleProfileClick = () => {
    if (searchResult) {
      navigate(
        `/matching/profile?user=${encodeURIComponent(searchResult.email)}`
      );
    }
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="친구 찾기" />
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* 검색 영역 */}
            <SearchBar
              value={searchEmail}
              onChange={setSearchEmail}
              onSearch={handleSearch}
              isSearching={isSearching}
              placeholder="email@email.com"
            />

        {/* 검색 결과 */}
        <div className="mb-6">
          {!isSearching && !searchResult && !notFound && (
            <div>
              <img
                src={findFriendMoha}
                alt="친구 검색"
                className="mx-auto w-[80%] block max-w-lg"
              />
              <p className="text-center text-custom-darkgray mb-16">
                영화 궁합을 보고 싶은 <br /> 친구의 이메일을 검색해주세요!
              </p>
              <div className="max-w-md mx-auto">
                <Button
                  onClick={handleSearch}
                  text="친구찾기"
                  disabled={isSearching || !searchEmail.trim()}
                />
              </div>
            </div>
          )}

          {!isSearching && notFound && (
            <div>
              <img
                src={emptyMoha}
                alt="친구 검색 결과 없음"
                className="mx-auto w-[80%] block max-w-lg"
              />
              <p className="text-center text-custom-darkgray mb-16">
                해당 유저를 찾을 수 없어요. <br /> 이메일을 다시 한 번 확인해주세요.
              </p>
              <div className="max-w-md mx-auto">
                <Button
                  onClick={handleSearch}
                  text="친구찾기"
                  disabled={isSearching || !searchEmail.trim()}
                />
              </div>
            </div>
          )}

          {searchResult && (
            <FriendSearchResultSection
              searchResult={searchResult}
              notFound={notFound}
              onProfileClick={handleProfileClick}
            />
          )}
        </div>
      </div>
    </div>
  );
}
