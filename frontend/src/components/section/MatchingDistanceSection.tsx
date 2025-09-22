// frontend/src/components/section/MatchingDistanceSection.tsx
import React from "react";
import Momo from "../../assets/모모.png";
import Haha from "../../assets/하하.png";

interface MatchDistanceProps {
  score: number; // 0~100
}

export default function MatchingDistanceSection({ score }: MatchDistanceProps) {
  const d = Math.max(0, Math.min(100, score));

  // 핵심: 두 아바타의 퍼센트 위치
  const leftPos = (100 - d) / 2; // %
  const rightPos = leftPos + d;  // %

  const markers = [0, 25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-red-500 font-bold text-2xl sm:text-3xl md:text-4xl">{d}m</p>

      <div className="relative w-[90%] max-w-[400px] h-[120px] flex items-center justify-center">
        {/* 트랙 */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-300 -translate-y-1/2" />

        {/* 마커 */}
        {markers.map((m) => (
          <div
            key={m}
            className="absolute w-2 h-2 sm:w-3 sm:h-3 bg-gray-400 rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${m}%` }}
          />
        ))}

        {/* 왼쪽(나) */}
        <div
          className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-[95%]"
          style={{ left: `${leftPos}%`, top: "50%" }}
        >
          <img
            src={Momo}
            alt="내 위치"
            className="w-10 sm:w-12 md:w-14 h-auto object-contain -mb-2 sm:-mb-2.5"
          />
          <i className="ri-arrow-down-s-fill text-red-500 text-xl sm:text-2xl md:text-3xl" />
        </div>

        {/* 오른쪽(친구) */}
        <div
          className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-[95%]"
          style={{ left: `${rightPos}%`, top: "50%" }}
        >
          <img
            src={Haha}
            alt="친구 위치"
            className="w-10 sm:w-12 md:w-14 h-auto object-contain -mb-2 sm:-mb-2.5"
          />
          <i className="ri-arrow-down-s-fill text-red-500 text-xl sm:text-2xl md:text-3xl" />
        </div>
      </div>
    </div>
  );
}
