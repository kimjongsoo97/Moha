// frontend/src/pages/matching/Matching.tsx

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import FriendSearchResultSection from "../../components/section/FriendSearchResultSection";
import SearchBar from "../../components/common/SearchBar";
import PageHeader from "../../components/layout/PageHeader";
import findFriendMoha from "../../assets/친구찾아모하.png";
import emptyMoha from "../../assets/없어모하.png";
import Button from "../../components/common/Button";
import { getEmail } from "@/apis/chemistryApi";
// axios 인스턴스 (경로는 프로젝트에 맞게 조정)

interface UserProfile {
  nickname: string;
  email: string;
  profileUrl: string;
  hashtags: string[];
}

/**
 * 친구와 궁합을 보는 페이지입니다.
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

  // URL 쿼리 파라미터가 있을 때 자동 검색 실행
  useEffect(() => {
    if (queryEmail) {
      setSearchEmail(queryEmail);
      handleSearchWithEmail(queryEmail);
    }
  }, [queryEmail]);

  const handleSearchWithEmail = async (email: string) => {
    if (!email.trim()) return;

    setIsSearching(true);
    setNotFound(false);
    setSearchResult(null);

    try {
      const response = await getEmail(email);
      // console.log(response)

      if (response.data) {
        // 백엔드 응답을 UserProfile 형식으로 매핑
        const user: UserProfile = {
          nickname: response.data.data.nickname,
          email: response.data.data.email,
          profileUrl: response.data.data.profileUrl || "",
          hashtags: response.data.data.hashtags || [],
        };
        setSearchResult(user);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      // console.error("검색 오류:", error);
      setNotFound(true);
    } finally {
      setIsSearching(false);
    }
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
      navigate(`/matching/profile?user=${encodeURIComponent(searchResult.email)}`);
    }
  };

  const FIND_IMG_URL = "/assets/matching/find";
  const NOT_FOUND_IMG_URL = "/assets/common/not_found";

  return (
    <div className="w-full bg-white pt-16 min-h-full">
      <PageHeader title="친구 찾기" showBackButton={false} />
      <div className="w-full mx-auto min-h-full px-4 py-4">
        {/* 검색 영역 */}
        <SearchBar value={searchEmail} onChange={setSearchEmail} onSearch={handleSearch} isSearching={isSearching} placeholder="email@example.com" />

        {/* 검색 결과 */}
        <div className="w-full">
          <div className="px-10 ">
            <div className="min-h-full flex flex-col justify-center">
              {!isSearching && !searchResult && !notFound && (
                <>
                  <div
                    className="relative w-full max-w-[380px] mx-auto mb-4 rounded-[12px]"
                    style={{ aspectRatio: "1" }} // 원본 비율 맞게 조정
                  >
                    <picture>
                      <source srcSet={`${FIND_IMG_URL}.avif`} type="image/avif" />
                      <source srcSet={`${FIND_IMG_URL}.webp`} type="image/webp" />
                      <source srcSet={`${FIND_IMG_URL}.png`} type="image/png" />
                      <img src={`${FIND_IMG_URL}.png`} alt="친구 검색" className="w-full max-w-[380px]  mx-auto  h-full object-cover object-top" decoding="async" />
                    </picture>
                  </div>
                  <p className="text-center text-sm sm:text-base text-custom-darkgray mb-10">
                    영화 궁합을 보고 싶은 <br /> 친구의 이메일을 검색해주세요!
                  </p>
                </>
              )}

              {!isSearching && notFound && (
                <>
                  <picture>
                    <source srcSet={`${NOT_FOUND_IMG_URL}.avif`} type="image/avif" />
                    <source srcSet={`${NOT_FOUND_IMG_URL}.webp`} type="image/webp" />
                    <source srcSet={`${NOT_FOUND_IMG_URL}.png`} type="image/png" />
                    <img src={`${NOT_FOUND_IMG_URL}.png`} alt="친구 검색 결과 없음" className="w-full max-w-[380px]  mx-auto  h-full object-cover object-top" decoding="async" />
                  </picture>
                  <p className="text-center text-custom-darkgray mb-10">
                    해당 유저를 찾을 수 없어요. <br /> 이메일을 다시 한 번 확인해주세요.
                  </p>
                </>
              )}
              {/* <div className="w-full mx-auto">
                <Button onClick={handleSearch} text="친구찾기" disabled={isSearching || !searchEmail.trim()} />
              </div> */}
            </div>
          </div>

          {searchResult && <FriendSearchResultSection searchResult={searchResult} notFound={notFound} onProfileClick={handleProfileClick} />}
        </div>
      </div>
    </div>
  );
}
