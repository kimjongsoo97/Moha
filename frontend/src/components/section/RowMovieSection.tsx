// frontend/src/components/section/RowMovieSection.tsx

import { useRef, useState, useEffect } from "react";
import RowMovieList from "../common/movieList/RowMovieList";
import RowMovieButton from "../common/movieList/RowMovieButton";

interface Movie {
  movieId: string;
  title: string;
  posterUrl: string;
}

interface RowMovieSectionProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movieId: string) => void;
  className?: string;
  hideRank?: boolean; // Add hideRank prop
  titleClassName?: string;
}

/**
 * 영화 리스트를 가로 스크롤로 보여주는 섹션 컴포넌트
 *
 * @description
 * 영화 포스터들을 가로로 나열하여 스크롤할 수 있는 섹션입니다.
 * 좌우 스크롤 버튼을 통해 영화 목록을 탐색할 수 있으며, 모바일에서는 터치 스크롤도 지원합니다.
 *
 * @components
 * - RowMovieList: 영화 카드들을 가로로 나열하는 리스트 컴포넌트
 * - RowMovieButton: 좌우 스크롤을 위한 버튼 컴포넌트
 *
 * @features
 * - 가로 스크롤 영화 리스트 표시
 * - 좌우 스크롤 버튼으로 탐색 가능
 * - 부드러운 스크롤 애니메이션 (300px씩 이동)
 * - 모바일 터치 스크롤 지원
 * - 스크롤바 숨김 처리
 * - 영화 클릭 시 상세 페이지 이동
 *
 * @param {string} title - 섹션 제목
 * @param {Movie[]} movies - 표시할 영화 데이터 배열
 * @param {function} onMovieClick - 영화 클릭 시 호출되는 콜백 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 가로 스크롤 영화 섹션 컴포넌트
 */
export default function RowMovieSection({
  title,
  movies,
  onMovieClick,
  className = "",
  hideRank,
  titleClassName,
}: RowMovieSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const checkScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setIsAtStart(scrollLeft === 0);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1); // 소수점 오차 방지
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // 초기 상태 체크
    checkScrollPosition();

    // 스크롤 이벤트 리스너 등록
    container.addEventListener("scroll", checkScrollPosition);
    return () => {
      container.removeEventListener("scroll", checkScrollPosition);
    };
  }, [movies]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`mb-8 ${className}`}>
      <h2
        className={
          titleClassName
            ? titleClassName
            : "text-xl font-bold text-custom-black mb-4 px-2"
        }
      >
        {title}
      </h2>
      <div className="relative">
        {/* 좌측 스크롤 버튼 */}
        <RowMovieButton
          direction="left"
          onClick={scrollLeft}
          className={isAtStart ? "opacity-30 pointer-events-none" : ""}
        />

        {/* 영화 리스트 */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto scrollbar-hide px-2"
        >
          <RowMovieList
            movies={movies}
            onMovieClick={onMovieClick}
            className="w-max"
            hideRank={hideRank}
          />
        </div>

        {/* 우측 스크롤 버튼 */}
        <RowMovieButton
          direction="right"
          onClick={scrollRight}
          className={isAtEnd ? "opacity-30 pointer-events-none" : ""}
        />
      </div>
    </div>
  );
}
