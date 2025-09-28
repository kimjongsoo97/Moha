import { useRef, useEffect, useCallback } from "react";

type DragScrollReturn<T extends HTMLElement> = {
  ref: React.RefObject<T | null>;
  onClickCapture: (e: React.MouseEvent) => void;
  onMouseDownCapture: (e: React.MouseEvent) => void;
  onWheel?: (e: React.WheelEvent) => void;
};

export function useDragScroll<T extends HTMLElement>(threshold = 8): DragScrollReturn<T> {
  const ref = useRef<T>(null);

  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const movedRef = useRef(false);

  const suppressClickOnceRef = useRef(false);
  const suppressMouseDownOnceRef = useRef(false);

  const onPointerDown = useCallback((e: PointerEvent) => {
    const el = ref.current;
    if (!el) return;

    // 이전 드래그 잔여 억제 플래그 초기화
    suppressMouseDownOnceRef.current = false;
    suppressClickOnceRef.current = false;

    isDownRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    startScrollLeftRef.current = el.scrollLeft;
  }, []);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const el = ref.current;
      if (!el || !isDownRef.current) return;

      const dx = e.clientX - startXRef.current;

      // 임계치 이상 이동해야 드래그로 판정
      if (!movedRef.current && Math.abs(dx) >= threshold) {
        movedRef.current = true;
      }

      if (movedRef.current) {
        el.scrollLeft = startScrollLeftRef.current - dx;
        // 스크롤 제스처 유지 위해 기본 동작 막기
        e.preventDefault();
      }
    },
    [threshold]
  );

  const finishDrag = useCallback((_e?: PointerEvent) => {
    if (movedRef.current) {
      // 드래그로 끝났다면 다음 1회의 mousedown & click을 억제
      suppressMouseDownOnceRef.current = true;
      suppressClickOnceRef.current = true;
    }
    isDownRef.current = false;
    movedRef.current = false;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.style.touchAction = "pan-x"; // 모바일 가로 드래그 자연스러움
    el.style.userSelect = "none"; // 드래그 중 텍스트 선택 방지

    const down = (e: PointerEvent) => onPointerDown(e);
    const move = (e: PointerEvent) => onPointerMove(e);
    const up = (e: PointerEvent) => finishDrag(e);
    const leave = () => finishDrag();

    el.addEventListener("pointerdown", down, { passive: true });
    el.addEventListener("pointermove", move, { passive: false }); // preventDefault 필요
    el.addEventListener("pointerleave", leave, { passive: true });
    el.addEventListener("pointercancel", up, { passive: true });
    // 컨테이너 밖에서 포인터가 올라가도 종료하도록 window에 바인딩
    window.addEventListener("pointerup", up, { passive: true });

    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", up);
      window.removeEventListener("pointerup", up);
    };
  }, [onPointerDown, onPointerMove, finishDrag]);

  // 드래그 직후 발생 가능한 '유령 클릭' 한 번만 캡처 단계에서 억제
  const onClickCapture = useCallback((e: React.MouseEvent) => {
    if (suppressClickOnceRef.current) {
      suppressClickOnceRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  const onMouseDownCapture = useCallback((e: React.MouseEvent) => {
    if (suppressMouseDownOnceRef.current) {
      suppressMouseDownOnceRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  // 데스크톱에서 세로 휠을 가로 스크롤로 매핑
  const onWheel = useCallback((e: React.WheelEvent) => {
    const el = ref.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, []);

  return { ref, onClickCapture, onMouseDownCapture, onWheel };
}
