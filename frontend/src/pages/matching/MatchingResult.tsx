import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import RowMovieSection from '../../components/section/RowMovieSection';
import MatchingResultContainer from '../../components/container/MatchingResultContainer';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/common/Button';
import { postChemistry } from '@/apis/chemistryApi';

interface GenreData {
  genre: string;
  score: number;
}

interface UserProfile {
  nickname: string;
  profileUrl: string;
  genreData: GenreData[];
}

export default function MatchingResult() {
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const friendEmail = searchParams.get('user');
  const info = searchParams.get('info');

  const [me, setMe] = useState<UserProfile | null>(null);
  const [partner, setPartner] = useState<UserProfile | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [togetherLiked, setTogetherLiked] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<{ distance: number; comment: string } | null>(null);
useEffect(() => {
  async function fetchData() {
    try {
      if (!friendEmail) return;

      const res = await postChemistry(friendEmail, info || '');
      const { data } = res;
      const payload = data.data; // 실제 API payload
      console.log("🔥 payload:", payload);

      if (!payload) {
        console.error("API 응답 없음:", res);
        return;
      }

      const convertGenre = (userGenre: Record<string, number>) =>
        Object.entries(userGenre).map(([genre, score]) => ({
          genre,
          score: score * 10, // 0~10 → 0~100 스케일 변환
        }));

      // 현재 사용자 (me)
      setMe({
        nickname: payload.me.nickname,
        profileUrl: payload.me.profileUrl ?? "/default-me.png",
        genreData: convertGenre(payload.me.userGenre),
      });

      // 상대방 정보 (partner)
      setPartner({
        nickname: payload.partner.nickname,
        profileUrl: payload.partner.profileUrl,
        genreData: convertGenre(payload.partner.userGenre),
      });

      // 추천 영화
      if (payload.recommendations) setRecommendations(payload.recommendations);
      if (payload.togetherLiked) setTogetherLiked(payload.togetherLiked);

      // metrics
      if (payload.metrics) setMetrics(payload.metrics);
console.log("🔥 recommendations state:", recommendations);

    } catch (err) {
      console.error("fetchData 오류:", err);
    }
  }

  fetchData();
}, [friendEmail, info]);


  if (!me || !partner) {
    return <div className="text-center py-20">로딩 중...</div>;
  }

  const bestGenres = me.genreData.filter(g => g.score >= 80).map(g => g.genre);
  const worstGenres = me.genreData.filter(g => g.score <= 50).map(g => g.genre);

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합 결과" />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <MatchingResultContainer
          user2={partner.nickname}
          userGenreData={me.genreData}
          friendGenreData={partner.genreData}
          bestGenres={bestGenres}
          worstGenres={worstGenres}
          onShareCompatibility={() => alert('궁합 결과를 공유했습니다!')}
          createSpiderChartPath={() => ''} // TODO: 기존 함수 그대로 연결
          createGridLines={() => []}
          getGenreLabels={() => []}
          info={info || metrics?.comment || ''}
          currentUserEmail="me@example.com"
          currentUserProfile={me}
          friendProfile={partner}
        />

        <div className="mt-8 mb-8 max-w-md mx-auto">
          <Button
            onClick={() => alert('궁합 결과 저장하기 기능 구현 예정!')}
            text="궁합 결과 저장하기"
            variant="primary"
          />
        </div>

        {/* 추천 영화 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">함께 볼 추천 영화</h2>

          <RowMovieSection
            title="추천 영화"
            movies={recommendations.map(m => ({
              id: String(m.movieId),
              title: m.title,
              posterUrl: m.posterPath,
            }))}
            onMovieClick={handleMovieClick}
          />

          <RowMovieSection
            title="둘 다 재밌게 본 영화"
            movies={togetherLiked.map(m => ({
              id: String(m.movieId),
              title: m.title,
              posterUrl: m.posterPath,
            }))}
            onMovieClick={handleMovieClick}
          />
        </div>
      </div>
    </div>
  );
}
