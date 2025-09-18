// frontend/src/components/section/MatchingDistanceSection.tsx
import React from 'react';
import Momo from '../../assets/모모.png';
import Haha from '../../assets/하하.png';

interface MatchDistanceProps {
  score: number; // 0~100
}

export default function MatchingDistanceSection({ score }: MatchDistanceProps) {
  const clamped = Math.min(100, Math.max(0, score));
  const trackWidth = 300; // 선분 전체 길이(px)
  const offset = (clamped / 100) * trackWidth; // 오른쪽 위치 계산
  const markers = [0, 25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-red-500 font-bold text-2xl sm:text-3xl md:text-4xl">{clamped}m</p>

      <div className="relative w-[90%] max-w-[400px] h-[120px] flex items-center justify-center">
        {/* 선분 */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-300 -translate-y-1/2" />

        {/* 마커 */}
        {markers.map((m) => (
          <div
            key={m}
            className="absolute w-2 h-2 sm:w-3 sm:h-3 bg-gray-400 rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${m}%` }}
          />
        ))}

        {/* 왼쪽 캐릭터 + 역삼각형 */}
        <div
          className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-[95%]"
          style={{ left: '0', top: '50%' }}
        >
          <img
            src={Momo}
            alt="내 위치"
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 -mb-2 sm:-mb-2.5"
          />
          <i className="ri-arrow-down-s-fill text-red-500 text-xl sm:text-2xl md:text-3xl" />
        </div>

        {/* 오른쪽 캐릭터 + 역삼각형 */}
        <div
          className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-[95%]"
          style={{ left: `${offset}px`, top: '50%' }}
        >
          <img
            src={Haha}
            alt="친구"
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 -mb-2 sm:-mb-2.5"
          />
          <i className="ri-arrow-down-s-fill text-red-500 text-xl sm:text-2xl md:text-3xl" />
        </div>
      </div>
    </div>
  );
}
