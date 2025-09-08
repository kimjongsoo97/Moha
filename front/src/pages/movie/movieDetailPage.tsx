import { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import StarRating from '../../components/common/StarRating';
import MovieCard from '../../components/common/movieList/MovieCard';

export default function MovieDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [showFullSummary, setShowFullSummary] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const movieData = {
    id: id || '1',
    title: '기생충',
    posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting%2C%20bright%20poster%20with%20clear%20text%20visibility&width=400&height=600&seq=detail1&orientation=portrait',
    ageRating: '15+',
    genre: '드라마',
    director: '봉준호',
    releaseYear: '2019',
    runningTime: '132분',
    hashtags: ['#사회비판', '#계급갈등', '#블랙코미디', '#아카데미수상작'],
    summary: '전원백수로 살 길 막막하지만 한 가족 네 식구가 모두 붙어살면서도 우애 좋고 낙천적인 기택(송강호) 가족. 장남 기우(최우식)에게 명문대생 친구가 연결시켜 준 고액 과외 자리는 모처럼 싹튼 고정수입의 희망이다. 드디어 흘러 들어간 박사장(이선균) 집. 그런데 이게 어떻게 된 걸까? 하나씩 박사장 가족에게 고용되기 시작하는 기택네 식구들. 그러나 평온하던 그들 사이에 예상치 못한 사건이 터지고, 걷잡을 수 없는 사태로 번져가는데…'
  };

  const similarMovies = [
    { id: '2', title: '올드보이', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=200&height=300&seq=similar1&orientation=portrait' },
    { id: '3', title: '아가씨', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=200&height=300&seq=similar2&orientation=portrait' },
    { id: '4', title: '버닝', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20indie%20movie%20burning%20poster%20with%20mysterious%20atmospheric%20background%20showcasing%20artistic%20movie%20poster%20design%20with%20subtle%20lighting%20and%20contemplative%20mood&width=200&height=300&seq=similar3&orientation=portrait' },
    { id: '5', title: '미나리', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20American%20family%20drama%20minari%20poster%20with%20warm%20rural%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20natural%20lighting%20and%20family%20themes&width=200&height=300&seq=similar4&orientation=portrait' },
    { id: '31', title: '곡성', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20horror%20mystery%20movie%20the%20wailing%20poster%20with%20dark%20forest%20background%20showcasing%20eerie%20horror%20poster%20design%20with%20supernatural%20thriller%20themes&width=200&height=300&seq=similar5&orientation=portrait' },
    { id: '32', title: '밀양', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20drama%20movie%20secret%20sunshine%20poster%20with%20emotional%20landscape%20background%20showcasing%20dramatic%20movie%20poster%20design%20with%20psychological%20depth%20themes&width=200&height=300&seq=similar6&orientation=portrait' },
    { id: '33', title: '마더', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20mother%20poster%20with%20dark%20maternal%20background%20showcasing%20intense%20psychological%20thriller%20poster%20design%20with%20family%20drama%20themes&width=200&height=300&seq=similar7&orientation=portrait' },
    { id: '34', title: '추격자', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20crime%20thriller%20movie%20the%20chaser%20poster%20with%20urban%20night%20background%20showcasing%20gritty%20crime%20poster%20design%20with%20noir%20thriller%20themes&width=200&height=300&seq=similar8&orientation=portrait' },
    { id: '35', title: '황해', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20action%20thriller%20movie%20the%20yellow%20sea%20poster%20with%20brutal%20action%20background%20showcasing%20intense%20action%20poster%20design%20with%20crime%20thriller%20themes&width=200&height=300&seq=similar9&orientation=portrait' },
    { id: '36', title: '도가니', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20social%20drama%20movie%20silenced%20poster%20with%20powerful%20justice%20background%20showcasing%20impactful%20social%20drama%20poster%20design%20with%20human%20rights%20themes&width=200&height=300&seq=similar10&orientation=portrait' }
  ];

  const handleBack = () => {
    navigate(-1);
  };

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
  };

  const handleSimilarMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const truncatedSummary = movieData.summary.length > 150 
    ? movieData.summary.substring(0, 150) + '...'
    : movieData.summary;

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* 포스터 및 영화 정보 */}
      <div className="relative max-w-4xl mx-auto">
        <div className="w-full h-96 bg-gray-200 overflow-hidden">
          <img 
            src={movieData.posterUrl}
            alt={movieData.title}
            className="w-full h-full object-cover object-top"
          />
        </div>
        
        {/* 뒤로가기 버튼 - 좌측 상단 */}
        <button
          onClick={handleBack}
          className="absolute top-4 left-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center cursor-pointer z-10"
        >
          <i className="ri-arrow-left-line text-white text-lg"></i>
        </button>

        {/* 찜 버튼 - 우측 상단 */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center cursor-pointer z-10"
        >
          <i className={`${isFavorite ? 'ri-heart-fill' : 'ri-heart-line'} text-white text-lg`}></i>
        </button>
        
        {/* 포스터 오버레이 정보 */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
              {movieData.ageRating}
            </div>
          </div>
          
          <h1 className="text-white text-2xl font-bold mb-2">{movieData.title}</h1>
          
          <p className="text-gray-200 text-sm mb-2">
            {movieData.genre} | {movieData.director} | {movieData.releaseYear} | {movieData.runningTime}
          </p>
          
          <div className="flex flex-wrap gap-1">
            {movieData.hashtags.map((tag, index) => (
              <span key={index} className="text-blue-300 text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 평점 */}
        <div className="mb-6 text-center">
          <h3 className="text-lg font-bold mb-3">평점을 남겨보세요</h3>
          <div className="flex justify-center">
            <StarRating 
              rating={rating}
              onRatingChange={setRating}
              size="xl"
            />
          </div>
        </div>

        {/* 줄거리 */}
        <div className="mb-6 max-w-2xl mx-auto">
          <h3 className="text-lg font-bold mb-3 text-center">줄거리</h3>
          <p className="text-gray-700 leading-relaxed text-sm text-center">
            {showFullSummary ? movieData.summary : truncatedSummary}
          </p>
          {movieData.summary.length > 150 && (
            <div className="text-center mt-2">
              <button
                onClick={() => setShowFullSummary(!showFullSummary)}
                className="text-blue-600 text-sm cursor-pointer"
              >
                {showFullSummary ? '접기' : '더보기'}
              </button>
            </div>
          )}
        </div>

        {/* 추가 정보 */}
        <div className="mb-8 max-w-md mx-auto">
          <h3 className="text-lg font-bold mb-3 text-center">상세 정보</h3>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex">
              <span className="text-gray-600 text-sm w-20">감독</span>
              <span className="text-gray-900 text-sm">{movieData.director}</span>
            </div>
            <div className="flex">
              <span className="text-gray-600 text-sm w-20">장르</span>
              <span className="text-gray-900 text-sm">{movieData.genre}</span>
            </div>
            <div className="flex">
              <span className="text-gray-600 text-sm w-20">개봉년도</span>
              <span className="text-gray-900 text-sm">{movieData.releaseYear}</span>
            </div>
            <div className="flex">
              <span className="text-gray-600 text-sm w-20">상영시간</span>
              <span className="text-gray-900 text-sm">{movieData.runningTime}</span>
            </div>
          </div>
        </div>

        {/* 비슷한 영화 */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 text-center">비슷한 영화</h3>
          <div className="hlist pb-2">
            <div className="flex space-x-3 pl-4 pr-4 md:pl-[calc((100%-640px)/2)] md:pr-[calc((100%-640px)/2)] lg:pl-[calc((100%-800px)/2)] lg:pr-[calc((100%-800px)/2)]">
              {similarMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  posterUrl={movie.posterUrl}
                  onClick={() => handleSimilarMovieClick(movie.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}