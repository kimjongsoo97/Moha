import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import recommendResultMoha from "../../assets/추천결과모하2.png";
import RowMovieSection from "../../components/section/RowMovieSection";
import Button from "../../components/common/Button";
import { postComment } from "@/apis/recommandationApi";

export default function RecommendResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const passedComment = location.state?.comment || ""; // ✅ Recommend에서 넘긴 comment

  const [comment, setComment] = useState("");
  const [movies, setMovies] = useState<
    { id: string; title: string; posterUrl: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const goToSearch = () => {
    navigate("/search");
  };

  useEffect(() => {
    const fetchResult = async () => {
      try {
        // comment가 있으면 post 요청, 없으면 빈 문자열로 요청
        const res = await postComment(passedComment);
        console.log("🎬 추천 결과:", res.data);

        if (res.data.success) {
          const { comment, content } = res.data.data;
          setComment(comment);
          setMovies(
            content.map((m: any) => ({
              id: String(m.movieId),
              title: m.title,
              posterUrl: m.posterPath,
            }))
          );
        }
      } catch (err) {
        console.error("❌ 추천 결과 불러오기 실패:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResult();
  }, [passedComment]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-bold text-custom-black">
            결과 생성 중입니다...
          </p>
          <p className="text-sm text-gray-500 mt-2">
            잠시만 기다려주세요 😊
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="영화 추천 결과" />
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 분석 결과 코멘트 */}
        <div className="text-center mb-8 border rounded-lg p-6">

          <p className="text-custom-black text-md font-bold mb-12">분석 결과</p>
          <div className="bg-gray-200 rounded-lg p-3 mx-12">
            <p className="text-custom-darkgray text-sm leading-relaxed">
              [한줄평 연결하기]
            </p>
          </div>
          <img
            src={recommendResultMoha}
            alt="영화 추천 결과"
            className="w-[70%] h-full object-cover object-top block mx-auto rounded-lg"
          />
          <div className="bg-gray-200 rounded-lg p-3">
            <p className="text-custom-darkgray text-sm leading-relaxed">
              {comment}
            </p>
          </div>
        </div>

        <div className="text-xl font-bold text-custom-black mb-4 px-2">
          추천 영화 리스트
        </div>

        {/* 국내영화 섹션 */}
        <RowMovieSection
          title="추천 영화"
          titleClassName="inline-block bg-red-100 text-custom-red text-md px-3 py-1 mx-2 mb-3 rounded-lg"
          movies={movies}
          onMovieClick={handleMovieClick}
          hideRank={true}
        />

        <div className="mt-12 mb-8">
          <Button
            onClick={goToSearch}
            text="추천 정확도 높이기"
            variant="primary"
          />
        </div>
      </div>
    </div>
  );
}
