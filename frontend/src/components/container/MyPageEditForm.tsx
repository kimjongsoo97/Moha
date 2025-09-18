import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FilterBar from "../section/FilterBar";
import Button from "../common/Button";
import Input from "../common/Input";
import Checkbox from "../common/Checkbox";
import { getProfile,patchProfile } from "@/apis/userApi";

export default function MyPageEditForm() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [availableHashtags, setAvailableHashtags] = useState<string[]>([]);
  const [hashtags, setHashtags] = useState<Record<string, boolean>>({});
  const [showMyRating, setShowMyRating] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await getProfile();
        const data = res.data.data;
-

        console.log("@@@@@@@@@@@해쉬태그 주세요 @@@@@@@")
      console.log(JSON.stringify(hashtags))
      console.log("@@@@@@@@@@@@@")

        setEmail(data.email);
        setHashtags(data.hashtags || {});
        setNickname(data.nickname);
        setShowMyRating(data.showMyRating ?? true);

        // 해시태그 목록(키만 뽑아서 배열로)
        setAvailableHashtags(Object.keys(data.hashtags || {}));
        
      } catch (err) {
        console.error("프로필 불러오기 실패:", err);
      }
    })();
  }, []);

  const handleHashtagToggle = (tag: string) => {
    setHashtags((prev) => ({
      ...prev,
      [tag]: !prev[tag],
    }));
  };
  // 프로필 변경후 저장하는곳
  const handleSave = async () => {
    try {
      await patchProfile({
        nickname,
        hashtags,
        showMyRating,
      });
      navigate("/mypage");
    } catch (err) {
      console.error("프로필 저장 실패:", err);
    }
  };

  return (
    <>
      <h1 className="text-xl font-bold text-center mb-8">정보 수정하기</h1>

      {/* 이메일 */}
      <div className="mb-6">
        <p className="font-bold mb-2">이메일</p>
        <Input type="email" value={email} disabled />
      </div>

      {/* 닉네임 */}
      <div className="mb-6">
        <p className="font-bold mb-2">닉네임</p>
        <Input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="닉네임을 입력하세요"
        />
      </div>

      {/* 해시태그 */}
      <div className="mb-6">
        <p className="font-bold mb-2">나의 해시태그</p>
        <FilterBar
          genres={availableHashtags}
          selectedGenres={Object.keys(hashtags).filter((tag) => hashtags[tag])}
          onGenreClick={handleHashtagToggle}
        />
      </div>

      {/* 좋아하는 영화 공개 여부 */}
      <div className="mb-8">
        <Checkbox
          id="showMyRating"
          label="내가 좋아하는 영화 공개"
          checked={showMyRating}
          onChange={() => setShowMyRating(!showMyRating)}
        />
      </div>

      {/* 저장 버튼 */}
      <div className="space-y-3">
        <Button
          onClick={handleSave}
          text="저장하기"
          variant="primary"
          className="w-full font-bold py-4 px-6 rounded-full"
        />
      </div>
    </>
  );
}
