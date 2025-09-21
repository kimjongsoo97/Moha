import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import friendMatchMoha from "../../assets/친구추천모하.png";
// ✅ CHANGED: 궁합 API 사용
import { postChemistry } from "@/apis/chemistryApi";

export default function MatchingInputPage() {
  const navigate = useNavigate();
  const { userEmail } = useParams<{ userEmail: string }>(); // URL에서 친구 이메일
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false); // ✅ CHANGED: 중복 클릭 방지
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleCompatibilityCheck = async () => {
    if (!userEmail) return;
    if (loading) return;                // ✅ CHANGED: 중복 방지
    setLoading(true);
    try {
      const info = inputValue.trim();

      // ✅ CHANGED: 여기서 바로 POST 호출(이전에는 결과 페이지에서 호출)
      const { data: result } = await postChemistry(userEmail, info);

      // ✅ CHANGED: 새로고침 대비 세션 캐시 저장 (10분 TTL)
      const payload = { inputs: { user: userEmail, info }, result, ts: Date.now() };
      sessionStorage.setItem("chemistry:last", JSON.stringify(payload));

      // ✅ CHANGED: 쿼리파람 대신 state로 결과 전달 (뒤로가도 재호출 없음)
      navigate("/matching/result", {
        replace: true,
        state: { inputs: payload.inputs, result: payload.result },
      });
    } catch (e) {
      console.error("궁합 요청 실패:", e);
      alert("처리 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const charCount = inputValue.length;
  const isOverLimit = charCount > 100;

  // textarea 자동 높이
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [inputValue]);

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합" />
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 이미지와 텍스트 */}
        <div className="text-center mb-8">
          <div className="w-auto max-w-md mx-auto mb-2 rounded-lg overflow-hidden">
            <img
              src={friendMatchMoha}
              alt="친구와 궁합보기"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="text-custom-darkgray text-lg font-bold">
            <span className="text-red-500">{userEmail ? userEmail.split("@")[0] : "친구"}</span>
            님과 <br />영화 궁합보기
          </p>
        </div>

        {/* 입력 필드 */}
        <div className="mb-6">
          <p className="text-custom-black py-1">추가 정보 입력</p>
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              "함께 볼 영화 추천시 참고하길 바라는 내용을 입력해 주세요 \nex) 시간가는 줄 모르고 볼 수 있는 킬링타임용 영화가 보고싶어"
            }
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-custom-darkgray resize-none overflow-hidden"
          />
          <div className="text-right text-xs mt-1 text-gray-400">
            <span className={isOverLimit ? "text-red-500" : ""}>{charCount}</span>/100
          </div>
        </div>

        {/* 궁합 확인 버튼 */}
        <Button
          onClick={handleCompatibilityCheck}
          text={loading ? "처리 중..." : "궁합 결과 보기"}  // ✅ CHANGED: 로딩 텍스트
          disabled={isOverLimit || loading}                 // ✅ CHANGED: 로딩/초과 시 비활성
          variant={isOverLimit || loading ? "disabled" : "primary"}
        />
      </div>
    </div>
  );
}
