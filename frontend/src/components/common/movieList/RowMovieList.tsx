// frontend/src/components/common/movieList/RowMovieList.tsx

import RowMovieCard from './RowMovieCard';

interface Movie {
  id?: string;
  movieId?: string | number;
  title: string;
  posterUrl: string;
}

interface RowMovieListProps {
  movies: Movie[];
  onMovieClick: (movieId: string) => void;
  className?: string;
  hideRank?: boolean; // Add hideRank prop
}

/**
 * 영화 카드들을 가로로 나열하는 리스트 컴포넌트
 * 
 * @description
 * 영화 데이터 배열을 받아서 각 영화를 RowMovieCard로 렌더링하여 가로로 나열합니다.
 * 가로 스크롤이 가능한 컨테이너 내에서 사용되며, 영화 클릭 시 상세 페이지로 이동할 수 있습니다.
 * 
 * @components
 * - RowMovieCard: 개별 영화 카드 컴포넌트
 * 
 * @features
 * - 영화 배열을 가로로 나열
 * - 각 영화 카드에 고유한 key 할당
 * - 영화 클릭 시 콜백 함수 호출
 * - 일정한 간격으로 카드 배치 (space-x-3)
 * - 반응형 레이아웃 지원
 * 
 * @param {Movie[]} movies - 표시할 영화 데이터 배열
 * @param {function} onMovieClick - 영화 클릭 시 호출되는 콜백 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 영화 리스트 컴포넌트
 */
export default function RowMovieList({ movies, onMovieClick, className = '', hideRank }: RowMovieListProps) {
  if (!Array.isArray(movies) || movies.length === 0) {
    // return <p className="text-gray-500">영화 데이터가 없습니다.</p>;
    return;
  }

  return (
    <div className={`flex space-x-3 ${className}`}>
      {movies.map((movie, index) => (
        <RowMovieCard
          key={movie.id || movie.movieId || index} // id 또는 movieId가 없으면 index로 fallback
          title={movie.title ?? "제목 없음"} // title이 없으면 기본값
          url={movie.posterUrl ?? "/default-poster.png"} // posterUrl 없으면 대체 이미지
          onClick={() => {
            const id = movie.id || String(movie.movieId);
            // console.log('Movie clicked:', movie, 'ID:', id);
            if (id) {
              onMovieClick(id);
            } else {
              // console.warn('Movie ID is missing:', movie);
            }
          }}
          rank={index + 1}
          hideRank={hideRank}
        />
      ))}
    </div>
  );
}