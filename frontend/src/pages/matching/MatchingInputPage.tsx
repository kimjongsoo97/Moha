import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import friendMatchMoha from "../../assets/친구추천모하.png"; // Reusing this asset

export default function MatchingInputPage() {
  const navigate = useNavigate();
  const { userEmail } = useParams<{ userEmail: string }>(); // Get friend's email from URL
  const [inputValue, setInputValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleCompatibilityCheck = () => {
    if (userEmail) {
      // Navigate to MatchingProfile, passing friend's email and input value
      navigate(`/matching/profile?user=${encodeURIComponent(userEmail)}&info=${encodeURIComponent(inputValue)}`);
    }
  };

  const charCount = inputValue.length;
  const isOverLimit = charCount > 100;

  // textarea 내용 변경 시 높이 자동 조정
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto"; // 초기화
    el.style.height = el.scrollHeight + "px"; // 내용에 맞게 높이 조정
  }, [inputValue]);

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합" />
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 이미지와 텍스트 */}
        <div className="text-center mb-8">
          <div className="w-auto max-w-md mx-auto mb-2 rounded-lg overflow-hidden">
            <img
              src={friendMatchMoha} // Reusing an existing asset
              alt="친구와 궁합보기"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="text-custom-darkgray text-lg font-bold">
            <span className="text-red-500">{userEmail ? userEmail.split('@')[0] : '친구'}</span>님과 <br />영화 궁합보기
          </p>
        </div>

        {/* 입력 필드 */}
        <div className="mb-6">
          <p className="text-custom-black py-1">추가 정보 입력</p>
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={"함께 볼 영화 추천시 참고하길 바라는 내용을 입력해 주세요 \nex) 시간가는 줄 모르고 볼 수 있는 킬링타임용 영화가 보고싶어"}
            rows={5} // 초기 높이 5줄
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-custom-darkgray resize-none overflow-hidden"
          />
          {/* 글자수 카운트 (textarea 바깥) */}
          <div className="text-right text-xs mt-1 text-gray-400">
            <span className={inputValue.length > 100 ? "text-red-500" : ""}>
              {inputValue.length}
            </span>
             /100
          </div>
        </div>

        {/* 궁합 확인 버튼 */}
        <Button
          onClick={handleCompatibilityCheck}
          text="궁합 결과 보기"
          disabled={isOverLimit}
          variant={isOverLimit ? "disabled" : "primary"}
        />
      </div>
    </div>
  );
}
