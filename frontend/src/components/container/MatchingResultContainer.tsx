// frontend/src/components/container/MatchingResultContainer.tsx

import { type ReactElement } from 'react';
import MatchingDistanceSection from '../section/MatchingDistanceSection';
import GenreSection from '../section/GenreSection';

interface GenreData {
  genre: string;
  score: number;
}

interface MatchingResultContainerProps {
  user2: string;
  userGenreData: GenreData[];
  friendGenreData: GenreData[];
  bestGenres: string[];
  worstGenres: string[];
  onShareCompatibility: () => void;
  createSpiderChartPath: (genreData: GenreData[], color: string) => string;
  createGridLines: () => ReactElement[];
  getGenreLabels: () => ReactElement[];
  className?: string;
}

/**
 * 궁합 결과를 표시하는 컨테이너 컴포넌트
 * 
 * @description
 * 두 사용자 간의 궁합 결과를 종합적으로 표시하는 컨테이너입니다.
 * 궁합도, 장르 분포 차트, Best/Worst 장르를 포함합니다.
 * 
 * @param {string} user2 - 상대방 사용자명
 * @param {GenreData[]} userGenreData - 내 장르 데이터
 * @param {GenreData[]} friendGenreData - 친구 장르 데이터
 * @param {string[]} bestGenres - Best 장르 배열
 * @param {string[]} worstGenres - Worst 장르 배열
 * @param {function} onShareCompatibility - 궁합 공유 버튼 클릭 핸들러
 * @param {function} createSpiderChartPath - 스파이더 차트 경로 생성 함수
 * @param {function} createGridLines - 격자선 생성 함수
 * @param {function} getGenreLabels - 장르 라벨 생성 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 궁합 결과 컨테이너 컴포넌트
 */
export default function MatchingResultContainer({
  user2,
  userGenreData,
  friendGenreData,
  bestGenres,
  worstGenres,
  onShareCompatibility,
  createSpiderChartPath,
  createGridLines,
  getGenreLabels,
  className = ''
}: MatchingResultContainerProps) {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm ${className}`}>
      <h1 className="text-xl font-bold text-gray-900 text-center mb-6">
        {user2}님과의 궁합
      </h1>

      {/* 섹션 1: 너와 나의 거리 */}
      <MatchingDistanceSection compatibility={78} />

      {/* 구분선 */}
      <div className="border-t border-gray-200 mb-6"></div>

      {/* 섹션 2: 장르 분포 */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">장르 분포</h3>
        
        {/* Spider Chart */}
        <div className="flex justify-center mb-4">
          <svg width="200" height="200">
            {createGridLines()}
            
            {/* 친구 데이터 (뒤에 그려서 겹침 효과) */}
            <path
              d={createSpiderChartPath(friendGenreData, '#f59e0b')}
              fill="rgba(245, 158, 11, 0.2)"
              stroke="#f59e0b"
              strokeWidth="2"
            />
            
            {/* 내 데이터 (앞에 그려서 겹침 효과) */}
            <path
              d={createSpiderChartPath(userGenreData, '#3b82f6')}
              fill="rgba(59, 130, 246, 0.2)"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            
            {getGenreLabels()}
          </svg>
        </div>

        {/* 범례 */}
        <div className="flex justify-center space-x-6 mb-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-700">나</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-amber-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-700">{user2}</span>
          </div>
        </div>

        {/* Best/Worst 장르 */}
        <GenreSection
          bestGenres={bestGenres}
          worstGenres={worstGenres}
        />
      </div>

      {/* 궁합 공유하기 버튼 */}
      <button
        onClick={onShareCompatibility}
        className="w-full bg-pink-600 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-pink-700 transition-colors"
      >
        궁합 공유하기
      </button>
    </div>
  );
}
