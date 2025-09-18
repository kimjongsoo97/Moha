import { useEffect, useRef, useState } from "react";

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let pointerId: number | null = null;
    const DRAG_THRESHOLD = 5; // pixels
    let pressTimer: number | null = null;        // &&& 마우스 눌린 시간 체크용
    const PRESS_TIME = 500; // ms  (0.1초)       // &&& 드래그 인식 최소 시간

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDown = true;
      setIsDragging(false); // Reset dragging state on new down
      pointerId = e.pointerId;
      el.setPointerCapture?.(pointerId);
      startX = e.clientX;
      startScroll = el.scrollLeft;
      document.body.style.userSelect = "none";
      document.body.style.cursor = "grabbing";

      // &&& 0.1초 이상 눌러야 드래그 true
      pressTimer = window.setTimeout(() => {
        pressTimer = null;
        setIsDragging(true);
      }, PRESS_TIME);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      // &&& 시간 조건도 걸리므로 dx 체크는 유지하지만 setIsDragging은 timer에서만
      if (Math.abs(dx) > DRAG_THRESHOLD && pressTimer === null) {
        setIsDragging(true);
      }
      el.scrollLeft = startScroll - dx;
    };

    const onPointerUp = () => {
      if (!isDown) return;
      isDown = false;

      // &&& 타이머가 아직 실행 중이면 취소 → 짧게 눌렀을 때 드래그 false 유지
      if (pressTimer !== null) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }

      if (pointerId != null) el.releasePointerCapture?.(pointerId);
      pointerId = null;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };

    el.addEventListener("pointerdown", onPointerDown, { passive: true });
    el.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("wheel", onWheel);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      // &&& 컴포넌트 언마운트 시 타이머 클리어
      if (pressTimer !== null) {
        clearTimeout(pressTimer);
      }
    };
  }, []);

  return { ref, isDragging };
}
