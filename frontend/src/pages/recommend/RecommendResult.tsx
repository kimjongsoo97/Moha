// frontend/src/pages/recommend/RecommendResult.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import recommendResultMoha from "../../assets/추천결과모하2.png";
import RowMovieSection from "../../components/section/RowMovieSection";
import Button from "../../components/common/Button";

export default function RecommendResult() {
  const navigate = useNavigate();
  const [foreignMovieFilter, setForeignMovieFilter] = useState(false);
  const [domesticMovieFilter, setDomesticMovieFilter] = useState(false);

  const foreignMovies = [
    {
      id: "1",
      title: "라라랜드",
      posterUrl:
        "https://readdy.ai/api/search-image?query=La%20La%20Land%20romantic%20musical%20movie%20poster%20with%20dreamy%20colorful%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20vibrant%20colors%20and%20cinematic%20composition&width=150&height=200&seq=rec1&orientation=portrait",
    },
    {
      id: "2",
      title: "어바웃 타임",
      posterUrl:
        "https://readdy.ai/api/search-image?query=About%20Time%20romantic%20comedy%20movie%20poster%20with%20warm%20heartwarming%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20cozy%20atmosphere%20and%20emotional%20composition&width=150&height=200&seq=rec2&orientation=portrait",
    },
    {
      id: "3",
      title: "인터스텔라",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Interstellar%20science%20fiction%20movie%20poster%20with%20cosmic%20space%20background%20showcasing%20epic%20movie%20poster%20design%20with%20celestial%20elements%20and%20futuristic%20composition&width=150&height=200&seq=rec3&orientation=portrait",
    },
    {
      id: "4",
      title: "어벤져스",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Avengers%20superhero%20action%20movie%20poster%20with%20heroic%20dynamic%20background%20showcasing%20action%20movie%20poster%20design%20with%20superhero%20elements%20and%20epic%20composition&width=150&height=200&seq=rec4&orientation=portrait",
    },
    {
      id: "5",
      title: "타이타닉",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Titanic%20romantic%20movie%20poster%20with%20oceanic%20blue%20background%20showcasing%20classic%20movie%20poster%20design%20with%20romantic%20themes%20and%20epic%20scale%20composition&width=150&height=200&seq=rec5&orientation=portrait",
    },
    {
      id: "6",
      title: "조커",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Joker%20psychological%20thriller%20movie%20poster%20with%20dark%20dramatic%20background%20showcasing%20intense%20movie%20poster%20design%20with%20psychological%20elements%20and%20dramatic%20lighting&width=150&height=200&seq=rec6&orientation=portrait",
    },
  ];

  const domesticMovies = [
    {
      id: "7",
      title: "기생충",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=150&height=200&seq=rec7&orientation=portrait",
    },
    {
      id: "8",
      title: "올드보이",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=150&height=200&seq=rec8&orientation=portrait",
    },
    {
      id: "9",
      title: "아가씨",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=150&height=200&seq=rec9&orientation=portrait",
    },
    {
      id: "10",
      title: "버닝",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20mystery%20drama%20movie%20burning%20poster%20with%20atmospheric%20moody%20background%20showcasing%20artistic%20movie%20poster%20design%20with%20psychological%20elements&width=150&height=200&seq=rec10&orientation=portrait",
    },
    {
      id: "11",
      title: "극한직업",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20action%20comedy%20movie%20extreme%20job%20poster%20with%20vibrant%20energetic%20background%20showcasing%20comedy%20movie%20poster%20design%20with%20dynamic%20composition&width=150&height=200&seq=rec11&orientation=portrait",
    },
    {
      id: "12",
      title: "신과함께",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20fantasy%20movie%20along%20with%20the%20gods%20poster%20with%20mystical%20supernatural%20background%20showcasing%20fantasy%20movie%20poster%20design%20with%20ethereal%20elements&width=150&height=200&seq=rec12&orientation=portrait",
    },
  ];

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const goToSearch = () => {
    navigate("/search");
  };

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
        </div>

        <div className="text-xl font-bold text-custom-black mb-4 px-2">
          추천 영화 리스트
        </div>

        {/* 국내영화 섹션 */}
        <RowMovieSection
          title="국내영화"
          titleClassName="inline-block bg-red-100 text-custom-red text-md px-3 py-1 mx-2 mb-3 rounded-lg"
          movies={domesticMovies}
          onMovieClick={handleMovieClick}
          hideRank={true}
        />

        {/* 해외영화 섹션 */}
        <RowMovieSection
          title="해외영화"
          titleClassName="inline-block bg-red-100 text-custom-red text-md px-3 py-1 mx-2 mb-3 rounded-lg"
          movies={foreignMovies}
          onMovieClick={handleMovieClick}
          hideRank={true}
        />

        {/* 하단 버튼 */}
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
