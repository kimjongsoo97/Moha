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
      <p className="text-red-500 font-bold text-2xl">{clamped}m</p>

      <div className="relative w-[300px] h-[120px] flex items-center justify-center">
        {/* 선분 */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-300 -translate-y-1/2" />

        {/* 마커 */}
        {markers.map((m) => (
          <div
            key={m}
            className="absolute w-2 h-2 bg-gray-400 rounded-full top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${m}%` }}
          />
        ))}

        {/* 왼쪽 캐릭터 + 역삼각형 */}
        <div
          className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-[95%]"
          style={{ left: '0', top: '50%' }}
        >
          <img src={Momo} alt="내 위치" className="w-12 h-12 -mb-2.5" />
          <i className="ri-arrow-down-s-fill text-red-500 text-2xl" />
        </div>

        {/* 오른쪽 캐릭터 + 역삼각형 */}
        <div
          className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-[95%]"
          style={{ left: `${offset}px`, top: '50%' }}
        >
          <img src={Haha} alt="친구" className="w-14 h-14 -mb-2.5" />
          <i className="ri-arrow-down-s-fill text-red-500 text-2xl" />
        </div>
      </div>
    </div>
  );
}
