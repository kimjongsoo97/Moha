import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import recommendMoha from "../../assets/추천모하.png";
import Button from "../../components/common/Button";
import LoadingModal from "../../components/modal/LoadingModal";
import { getLevel, postComment } from "@/apis/recommandationApi";
import { useUserStore } from "@/stores/userStore";
import { useConfirm } from "@/components/common/ConfirmContext";
import InfoNotice from "@/components/common/InfoNotice";

export default function Recommend() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [loading, setLoading] = useState(false);
  const nickname = useUserStore((s) => s.user?.nickname) ?? "";
  const isLogin = useUserStore((s) => !!s.user);
  const { alert } = useConfirm();

  // Recommend.tsx
  const handleRecommendation = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await getLevel();
      const level = res.data.data?.level;

      if (level == null || level < 1) {
        await alert("레벨 1 이상부터 추천 받을 수 있어요.");
        return;
      }

      const commentToUse = inputValue.trim();

      const { data: result } = await postComment(commentToUse);

      const payload = {
        inputs: { comment: commentToUse, level },
        result,
        ts: Date.now(),
      };
      sessionStorage.setItem("recommend:last", JSON.stringify(payload));

      navigate("/recommend/result", {
        replace: true,
        state: { inputs: payload.inputs, result: payload.result },
      });
    } catch (err) {
      // console.error("추천 처리 중 에러:", err);
      await alert("처리 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => navigate("/login");

  const charCount = inputValue.length;
  const isOverLimit = charCount > 100;
  const RECOMMEND_IMG_URL = "/assets/recommend/recommend";

  // textarea 내용 변경 시 높이 자동 조정
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto"; // 초기화
    el.style.height = el.scrollHeight + "px"; // 내용에 맞게 높이 조정
  }, [inputValue]);

  return (
    <div className="w-full min-h-full bg-white pt-16">
      <PageHeader title="영화 추천받기" showBackButton={false} />
      <div className="w-full mx-auto px-4">
        {/* 이미지와 텍스트 */}
        <div className="w-full text-center mb-8">
          <div className="w-full  mx-auto mb-2 rounded-lg overflow-hidden">
            {/* <picture>
              <source srcSet={`${RECOMMEND_IMG_URL}.webp`} type="image/webp" />
              <source srcSet={`${RECOMMEND_IMG_URL}.png`} type="image/png" />
              <img src={`${RECOMMEND_IMG_URL}.png`} alt="영화추천" className="w-full max-w-[380px]  mx-auto  h-full object-cover object-top" decoding="async" />
            </picture> */}
            <img
              src={recommendMoha}
              alt="영화 추천"
              className="w-full max-w-[400px] mx-auto h-full object-cover object-top"
            />
          </div>
          <p className="text-custom-darkgray text-lg font-bold">
            {" "}
            {nickname ? (
              <>
                {" "}
                <span className="text-red-500">{nickname}</span>님과 <br />딱
                맞는 영화 추천받기{" "}
              </>
            ) : (
              <>딱 맞는 영화 추천받기</>
            )}
          </p>
        </div>

        {/* 입력 필드 */}
        <div className="mb-6">
          <InfoNotice>
            프로필 갱신을 하면 더 최신 분석 정보로 추천 받을 수 있어요!
          </InfoNotice>
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              "영화 추천시 참고하길 바라는 내용을 입력해주세요 \nex)시간 가는 줄 모르고 볼 수 있는 킬링 타임용 재밌는 영화가 보고 싶어 "
            }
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
        {isLogin ? (
          <Button
            onClick={handleRecommendation}
            text={loading ? "처리 중..." : "추천 결과 보기"} // ✅ 로딩 텍스트
            disabled={isOverLimit || loading} // ✅ 로딩/초과 시 비활성
            variant={isOverLimit || loading ? "disabled" : "primary"}
          />
        ) : (
          <Button
            onClick={handleLogin}
            text={"로그인 후 추천받기"} // ✅ 로딩 텍스트
            variant={"primary"}
          />
        )}
      </div>

      {/* 로딩 모달 */}
      <LoadingModal
        isOpen={loading}
        message="영화 추천을 생성하고 있습니다..."
      />
    </div>
  );
}
