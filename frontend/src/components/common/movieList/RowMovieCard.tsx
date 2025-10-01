// frontend/src/components/common/movieList/RowMovieCard.tsx

import { buildPosterSources } from "@/utils/image";

interface RowMovieCardProps {
  title: string;
  url: string;
  onClick: () => void;
  className?: string;
}

/**
 * 가로 스크롤 리스트에서 사용되는 영화 카드 컴포넌트
 *
 * @description
 * 영화 포스터와 제목을 표시하는 작은 카드 컴포넌트입니다.
 * 가로 스크롤 리스트에서 사용되며, 클릭 시 영화 상세 페이지로 이동할 수 있습니다.
 *
 * @features
 * - 영화 포스터 이미지 표시 (2:3 비율)
 * - 영화 제목 표시 (2줄 제한)
 * - 클릭 가능한 인터랙션
 * - 고정된 너비 (w-32)로 일관된 레이아웃
 * - 둥근 모서리 디자인
 * - 이미지 오버플로우 처리
 *
 * @param {string} title - 영화 제목
 * @param {string} url - 영화 포스터 이미지 URL
 * @param {function} onClick - 카드 클릭 시 호출되는 콜백 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 영화 카드 컴포넌트
 */
interface RowMovieCardProps {
  title: string;
  url: string;
  onClick: () => void;
  className?: string;
  rank?: number;
  hideRank?: boolean; // Add hideRank prop
}

// ... (rest of the file is the same until the component)

export default function RowMovieCard({ title, url, onClick, className = "", rank, hideRank }: RowMovieCardProps) {
  const { src, srcSet, sizes, width, height } = buildPosterSources(url, 128);
  return (
    <div className={`flex-shrink-0 w-32 cursor-pointer ${className}`} onClick={onClick}>
      <div className="relative bg-custom-lightgray aspect-[2/3] rounded-lg overflow-hidden mb-2">
        <img src={src} srcSet={srcSet} sizes={sizes} alt={title} className="w-full h-full object-cover" loading="lazy" width={width} height={height} decoding="async" fetchPriority="low" />
        {rank &&
          !hideRank && ( // Conditionally render the badge
            <div className="absolute top-1 left-1 bg-black/75 text-white text-xs font-bold px-2 py-1 rounded-md ">{rank}위</div>
          )}
      </div>
      <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{title}</h3>
    </div>
  );
}
