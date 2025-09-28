// frontend/src/pages/matching/MatchingInputPage.tsx

import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import LoadingModal from "../../components/modal/LoadingModal";
import friendMatchMoha from "../../assets/친구추천모하.png";
import { postChemistry, getProfile } from "@/apis/chemistryApi";
import { useConfirm } from "@/components/common/ConfirmContext";
import InfoNotice from "@/components/common/InfoNotice";

export default function MatchingInputPage() {
  const navigate = useNavigate();
  const { userEmail } = useParams<{ userEmail: string }>(); // URL에서 친구 이메일
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { alert } = useConfirm();

  // 마운트 시 프로필 로드
  useEffect(() => {
    if (!userEmail) return;
    let cancelled = false;
    (async () => {
      try {
        const { data } = await getProfile(userEmail);
        if (cancelled) return;
        if (data?.success) {
          setProfile(data);
        }
      } catch (e) {
        // console.error("프로필 불러오기 실패:", e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userEmail]);

  const handleCompatibilityCheck = async () => {
    if (!userEmail) return;
    if (loading) return;
    // 레벨 유효성 검사
    const myLevel: number | undefined = profile?.data?.myLevel;
    const partnerLevel: number | undefined = profile?.data?.otherUser?.level;

    if (myLevel === undefined || partnerLevel === undefined) {
      await alert("프로필 정보를 불러오는 중입니다. 잠시 후 다시 시도해주세요.");
      return;
    }
    if (myLevel < 1 && partnerLevel < 1) {
      await alert("상대방과 내가 모두 레벨 1 이상이어야 궁합 결과를 확인할 수 있어요.");
      return;
    }
    if (myLevel < 1) {
      await alert("레벨 1 이상부터 궁합 결과를 확인할 수 있어요.");
      return;
    }
    if (partnerLevel < 1) {
      await alert("상대방 레벨이 1 이상이어야 궁합 결과를 확인할 수 있어요.");
      return;
    }

    setLoading(true);
    try {
      const info = inputValue.trim();

      const { data: result } = await postChemistry(userEmail, info);

      const payload = { inputs: { user: userEmail, info }, result, ts: Date.now() };
      sessionStorage.setItem("chemistry:last", JSON.stringify(payload));
      // console.log(payload);

      navigate("/matching/result", {
        replace: true,
        state: { inputs: payload.inputs, result: payload.result },
      });
    } catch (e) {
      // console.error("궁합 요청 실패:", e);
      await alert("처리 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const charCount = inputValue.length;
  const isOverLimit = charCount > 100;
  const partnerNickname = profile?.data?.otherUser?.nickname;
  const FRIEND_MATCHING_IMG_URL_PATH = "/assets/matching/friend_matching";

  // textarea 자동 높이
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [inputValue]);

  return (
    <div className="w-full min-h-full bg-white pt-16">
      <PageHeader title="영화 궁합" />
      <div className="w-full px-4">
        {/* 이미지와 텍스트 */}
        <div className="text-center mb-8">
          <div className="w-full mx-auto mb-2 px-10 rounded-lg overflow-hidden">
            {/* <picture>
              <source srcSet={`${FRIEND_MATCHING_IMG_URL_PATH}.webp`} type="image/webp" />
              <source srcSet={`${FRIEND_MATCHING_IMG_URL_PATH}.png`} type="image/png" />
              <img src={`${FRIEND_MATCHING_IMG_URL_PATH}.png`} alt="친구와 궁합보기" className="w-full max-w-[380px]  mx-auto  h-full object-cover object-top" decoding="async" />
            </picture> */}
            <img src={friendMatchMoha} alt="친구와 궁합보기" className="w-full max-w-[380px]  mx-auto  h-full object-cover object-top" decoding="async" />
          </div>
          <p className="text-grayscale-50 text-lg sm:text-xl leading-tight font-medium">
            {/* <span className="text-red-500">{userEmail ? userEmail.split("@")[0] : "친구"}</span>
            님과 <br />영화 궁합보기 */}
            <span className="text-red-500 font-bold">{partnerNickname ? partnerNickname.split("@")[0] : "친구"}</span>
            님과 영화 궁합보기
          </p>
        </div>

        {/* 입력 필드 */}
        <div className="mb-6 flex flex-col">
          <InfoNotice>프로필 갱신을 하면 더 최신 분석 정보로 추천 받을 수 있어요!</InfoNotice>
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={"함께 볼 영화 추천시 참고하길 바라는 내용을 입력해 주세요 \nex) 시간가는 줄 모르고 볼 수 있는 킬링타임용 영화가 보고싶어"}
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
          text={loading ? "처리 중..." : "궁합 결과 보기"} // ✅ CHANGED: 로딩 텍스트
          disabled={isOverLimit || loading} // ✅ CHANGED: 로딩/초과 시 비활성
          variant={isOverLimit || loading ? "disabled" : "primary"}
        />
      </div>

      {/* 궁합 분석 로딩 모달 */}
      <LoadingModal 
        isOpen={loading} 
        message="궁합을 분석하고 있습니다..." 
      />
    </div>
  );
}
