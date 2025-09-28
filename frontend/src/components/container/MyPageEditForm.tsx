import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FilterBar from "../section/FilterBar";
import Button from "../common/Button";
import Input from "../common/Input";
import Checkbox from "../common/Checkbox";
import { getProfile, patchProfile } from "@/apis/userApi";
import { checkNickname } from "@/apis/authApi";
import { useUserStore } from "@/stores/userStore";
import { useConfirm } from "../common/ConfirmContext";

export default function MyPageEditForm() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [originalNickname, setOriginalNickname] = useState("");
  const [isNicknameDuplicated, setIsNicknameDuplicated] = useState(false);
  const [email, setEmail] = useState("");
  const [availableHashtags, setAvailableHashtags] = useState<string[]>([]);
  const [hashtags, setHashtags] = useState<Record<string, boolean>>({});
  const [showMyRating, setShowMyRating] = useState(true);
  const provider = useUserStore((state) => state.user?.provider);
  const { alert } = useConfirm();

  // IME 조합 상태
  const [isComposing, setIsComposing] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getProfile();
        const data = res.data.data;
        // console.log("해시태그", JSON.stringify(hashtags));

        setEmail(data.email);
        setHashtags(data.hashtags || {});
        setNickname(data.nickname);
        setOriginalNickname(data.nickname);
        setShowMyRating(data.showMyRating ?? true);

        // 해시태그 목록(키만 뽑아서 배열로)
        setAvailableHashtags(Object.keys(data.hashtags || {}));
      } catch (err) {
        // console.error("프로필 불러오기 실패:", err);
        navigate("/login");
      }
    })();
  }, []);

  const handleHashtagToggle = (tag: string) => {
    setHashtags((prev) => ({
      ...prev,
      [tag]: !prev[tag],
    }));
  };

  const nicknameRegex = /^[가-힣a-zA-Z0-9]{2,12}$/;

  // 닉네임 중복 확인
  const handleNicknameChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rawValue = e.target.value;

    // 조합 중이면 값만 저장하고 API 호출 금지
    if (isComposing) {
      setNickname(rawValue);
      return;
    }

    // 특수문자 제거
    const sanitizedValue = rawValue.replace(/[^가-힣a-zA-Z0-9]/g, "");
    setNickname(sanitizedValue);

    // 빈 값이나 원래 닉네임이면 중복 체크 초기화
    if (!sanitizedValue || sanitizedValue === originalNickname) {
      setIsNicknameDuplicated(false);
      return;
    }

    // 글자수/문자 체크
    if (!nicknameRegex.test(sanitizedValue)) {
      setIsNicknameDuplicated(false); // 유효하지 않으면 중복 체크 안 함
      return;
    }
    // 중복 체크 API 호출
    try {
      const res = await checkNickname(sanitizedValue);
      setIsNicknameDuplicated(!res.data.data.available);
    } catch (err) {
      setIsNicknameDuplicated(true); // 에러 시 중복 처리
    }
  };

  // IME 조합 시작/종료
  const handleCompositionStart = () => setIsComposing(true);
  const handleCompositionEnd = (
    e: React.CompositionEvent<HTMLInputElement>
  ) => {
    setIsComposing(false);
    handleNicknameChange(e as unknown as React.ChangeEvent<HTMLInputElement>);
  };

  // 프로필 변경후 저장하는곳
  const handleSave = async () => {
    if (!nickname.trim()) {
      await alert("닉네임을 입력해주세요.");
      return;
    }

    if (isNicknameDuplicated) {
      await alert("이미 사용 중인 닉네임입니다. 다른 닉네임을 사용해주세요.");
      return;
    }

    try {
      await patchProfile({
        nickname,
        hashtags,
        showMyRating,
      });
      navigate("/mypage/profile");
    } catch (err) {
      // console.error("프로필 저장 실패:", err);
    }
  };

  const handleChangePassword = () => navigate("/mypage/editPassword");
  const handleDeleteAccount = () => {
    navigate("/mypage/delete", {
      state: { email }, // ✅ email 전달
    });
  };

  return (
    <div className="w-full mx-auto px-6 py-12">
      {/* 이메일 */}
      <div className="mb-6">
        <p className="font-bold mb-2">이메일</p>
        <Input type="email" value={email} disabled />
      </div>

      {/* 닉네임 */}
      <div className="mb-6">
        <p className="font-bold mb-2">닉네임</p>
        <div className="relative">
          <Input
            type="text"
            value={nickname}
            onChange={handleNicknameChange}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            placeholder="닉네임을 입력하세요"
            className={isNicknameDuplicated ? "pr-40 border-red-500" : ""}
          />
          {isNicknameDuplicated && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-red-500 whitespace-nowrap">
              이미 사용중인 닉네임입니다
            </span>
          )}
        </div>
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
          variant={isNicknameDuplicated ? "secondary" : "primary"}
          className="w-full font-bold py-4 px-6 rounded-full"
        />

        {provider === "LOCAL" && (
          <div className="flex space-x-3">
            <Button
              onClick={handleChangePassword}
              text="비밀번호 변경하기"
              variant="secondary"
              className="w-auto font-bold py-4 px-6 rounded-full"
              // className="w-auto flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium"
            />
          </div>
        )}
        <div className="flex justify-end">
          <button
            onClick={handleDeleteAccount}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            탈퇴하기
          </button>
        </div>
      </div>
    </div>
  );
}
