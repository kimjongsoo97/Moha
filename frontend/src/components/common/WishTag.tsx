// src/components/common/WishTag.tsx
import { useState, useEffect } from "react";
import { addWish, deleteWish } from "@/apis/wishApi";

interface WishTagProps {
  isWished?: boolean;
  movieId: number;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  onWishCheck?: (nextState: boolean) => void;
}

export default function WishTag({
  isWished = false,
  movieId,
  size = "md",
  onWishCheck,
}: WishTagProps) {
  // ### 변경: 로컬 상태를 props와 동기화하도록 useEffect 추가
  const [nowWished, setNowWished] = useState(isWished);
  const [pending, setPending] = useState(false); // ### 변경: 중복 클릭 방지용 상태

  // ### 변경: 부모로부터 isWished가 바뀔 때 로컬 상태 동기화
  useEffect(() => {
    setNowWished(isWished);
  }, [isWished]);

  const sizeClasses: Record<NonNullable<WishTagProps["size"]>, string> = {
    // 아이콘/텍스트 크기 클래스 (원하시면 width/height로 변경 가능)
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-4xl",
    "3xl": "text-6xl",
  };

  const handleClick = async () => {
    if (pending) return; // ### 변경: 이미 요청 중이면 무시
    const next = !nowWished;

    // ### 변경: UX 개선을 위한 낙관적 업데이트 (UI 즉시 반영)
    setNowWished(next);
    setPending(true);

    try {
      let res;
      if (next) {
        // console.log('add 요청')
        res = await addWish(movieId);
      } else {
        // console.log('delete요청')
        res = await deleteWish(movieId);
      }

        // console.log("WishTag API 응답:", res.data); 

      // ### 변경: 요청 성공 시 부모 콜백으로 상태 알림
      onWishCheck?.( next);
    } catch (e) {
      // ### 변경: 실패 시 롤백
      // console.error("찜 상태 변경 실패", e);
      setNowWished(!next); // 이전 상태로 되돌림
      // 부모에도 실패를 알리고 싶다면 여기서 알릴 수 있음
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      type="button"
      disabled={pending} // ### 변경: 요청 중엔 버튼 비활성화
      aria-pressed={nowWished}
      aria-label={nowWished ? "찜 해제" : "찜하기"}
      onClick={handleClick}
      // ### 변경: pending일 때 시각적으로도 표시
      className={`flex items-center justify-center rounded-full transition-colors ${sizeClasses[size]} ${
        pending ? "opacity-60 pointer-events-none" : ""
      }`}
      title={nowWished ? "찜 해제" : "찜하기"}
    >
      <i
        className={`${
          nowWished ? "ri-bookmark-fill text-red-500" : "ri-bookmark-line text-gray-500"
        }`}
      />
    </button>
  );
}
