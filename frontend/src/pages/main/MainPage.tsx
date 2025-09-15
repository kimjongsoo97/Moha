import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ServiceDescriptionModal from "../../components/modal/ServiceDescriptionModal";
import Button from "../../components/common/Button";
import RowMovieSection from "../../components/section/RowMovieSection";
import mohaMainImage from "../../assets/메인모하.png";

export default function Home() {
  const navigate = useNavigate();
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  const weeklyRankingMovies = [
    {
      id: "1",
      title: "기생충",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=200&height=300&seq=weekly1&orientation=portrait",
    },
    {
      id: "2",
      title: "올드보이",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=200&height=300&seq=weekly2&orientation=portrait",
    },
    {
      id: "3",
      title: "아가씨",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=200&height=300&seq=weekly3&orientation=portrait",
    },
    {
      id: "4",
      title: "버닝",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20indie%20movie%20burning%20poster%20with%20mysterious%20atmospheric%20background%20showcasing%20artistic%20movie%20poster%20design%20with%20subtle%20lighting%20and%20contemplative%20mood&width=200&height=300&seq=weekly4&orientation=portrait",
    },
    {
      id: "5",
      title: "미나리",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20American%20family%20drama%20minari%20poster%20with%20warm%20rural%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20natural%20lighting%20and%20family%20themes&width=200&height=300&seq=weekly5&orientation=portrait",
    },
    {
      id: "16",
      title: "결백",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20legal%20thriller%20movie%20poster%20with%20dramatic%20courtroom%20background%20showcasing%20intense%20legal%20drama%20poster%20design%20with%20justice%20themes%20and%20professional%20composition&width=200&height=300&seq=weekly6&orientation=portrait",
    },
    {
      id: "17",
      title: "극한직업",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20action%20comedy%20movie%20poster%20with%20dynamic%20action%20background%20showcasing%20humorous%20action%20movie%20poster%20design%20with%20colorful%20and%20energetic%20composition&width=200&height=300&seq=weekly7&orientation=portrait",
    },
    {
      id: "18",
      title: "타짜",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20gambling%20crime%20movie%20poster%20with%20casino%20background%20showcasing%20stylish%20crime%20thriller%20poster%20design%20with%20dark%20atmospheric%20mood&width=200&height=300&seq=weekly8&orientation=portrait",
    },
    {
      id: "19",
      title: "신과함께",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20fantasy%20afterlife%20movie%20poster%20with%20mystical%20underworld%20background%20showcasing%20epic%20fantasy%20poster%20design%20with%20supernatural%20elements&width=200&height=300&seq=weekly9&orientation=portrait",
    },
    {
      id: "20",
      title: "1987",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20historical%20drama%20movie%20poster%20with%201980s%20political%20background%20showcasing%20powerful%20historical%20drama%20poster%20design%20with%20patriotic%20themes&width=200&height=300&seq=weekly10&orientation=portrait",
    },
  ];

  const upcomingMovies = [
    {
      id: "6",
      title: "다음 소희",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20upcoming%20drama%20movie%20poster%20with%20contemporary%20clean%20background%20showcasing%20modern%20movie%20poster%20design%20with%20fresh%20typography%20and%20current%20cinematography%20style&width=200&height=300&seq=upcoming1&orientation=portrait",
    },
    {
      id: "7",
      title: "헤어질 결심",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20romantic%20thriller%20movie%20poster%20with%20sophisticated%20modern%20background%20showcasing%20elegant%20movie%20poster%20design%20with%20romantic%20and%20mysterious%20elements&width=200&height=300&seq=upcoming2&orientation=portrait",
    },
    {
      id: "8",
      title: "브로커",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20family%20drama%20movie%20broker%20poster%20with%20warm%20emotional%20background%20showcasing%20touching%20movie%20poster%20design%20with%20humanistic%20themes%20and%20gentle%20lighting&width=200&height=300&seq=upcoming3&orientation=portrait",
    },
    {
      id: "9",
      title: "탑건: 매버릭",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Top%20Gun%20Maverick%20action%20movie%20poster%20with%20dynamic%20sky%20background%20showcasing%20thrilling%20movie%20poster%20design%20with%20aviation%20themes%20and%20high-energy%20composition&width=200&height=300&seq=upcoming4&orientation=portrait",
    },
    {
      id: "10",
      title: "닥터 스트레인지 2",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Doctor%20Strange%20multiverse%20movie%20poster%20with%20magical%20mystical%20background%20showcasing%20superhero%20movie%20poster%20design%20with%20cosmic%20elements%20and%20magical%20effects&width=200&height=300&seq=upcoming5&orientation=portrait",
    },
    {
      id: "21",
      title: "블랙 아담",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Black%20Adam%20DC%20superhero%20movie%20poster%20with%20electric%20lightning%20background%20showcasing%20powerful%20superhero%20poster%20design%20with%20dark%20heroic%20themes&width=200&height=300&seq=upcoming6&orientation=portrait",
    },
    {
      id: "22",
      title: "아바타 2",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Avatar%202%20science%20fiction%20movie%20poster%20with%20underwater%20ocean%20background%20showcasing%20epic%20sci-fi%20poster%20design%20with%20blue%20alien%20world%20themes&width=200&height=300&seq=upcoming7&orientation=portrait",
    },
    {
      id: "23",
      title: "존 윅 4",
      posterUrl:
        "https://readdy.ai/api/search-image?query=John%20Wick%204%20action%20movie%20poster%20with%20dark%20urban%20background%20showcasing%20intense%20action%20thriller%20poster%20design%20with%20neo-noir%20styling&width=200&height=300&seq=upcoming8&orientation=portrait",
    },
    {
      id: "24",
      title: "인디아나 존스 5",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Indiana%20Jones%205%20adventure%20movie%20poster%20with%20archaeological%20ruins%20background%20showcasing%20classic%20adventure%20poster%20design%20with%20treasure%20hunting%20themes&width=200&height=300&seq=upcoming9&orientation=portrait",
    },
    {
      id: "25",
      title: "미션 임파서블 7",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Mission%20Impossible%207%20action%20spy%20movie%20poster%20with%20explosive%20stunt%20background%20showcasing%20high-octane%20action%20poster%20design%20with%20espionage%20themes&width=200&height=300&seq=upcoming10&orientation=portrait",
    },
  ];

  const nowShowingMovies = [
    {
      id: "11",
      title: "범죄도시 3",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20action%20crime%20movie%20poster%20with%20intense%20dark%20background%20showcasing%20powerful%20movie%20poster%20design%20with%20action%20elements%20and%20bold%20character%20portrayal&width=200&height=300&seq=showing1&orientation=portrait",
    },
    {
      id: "12",
      title: "스파이더맨",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Spider-Man%20superhero%20movie%20poster%20with%20dynamic%20city%20background%20showcasing%20heroic%20movie%20poster%20design%20with%20web-slinging%20action%20and%20urban%20landscape&width=200&height=300&seq=showing2&orientation=portrait",
    },
    {
      id: "13",
      title: "듄",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Dune%20science%20fiction%20movie%20poster%20with%20desert%20planet%20background%20showcasing%20epic%20movie%20poster%20design%20with%20futuristic%20elements%20and%20grand%20scale%20composition&width=200&height=300&seq=showing3&orientation=portrait",
    },
    {
      id: "14",
      title: "블랙 위도우",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Black%20Widow%20Marvel%20movie%20poster%20with%20sleek%20action%20background%20showcasing%20superhero%20movie%20poster%20design%20with%20spy%20thriller%20elements%20and%20dynamic%20action%20poses&width=200&height=300&seq=showing4&orientation=portrait",
    },
    {
      id: "15",
      title: "분노의 질주 9",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Fast%20and%20Furious%20action%20movie%20poster%20with%20high-speed%20car%20background%20showcasing%20adrenaline%20movie%20poster%20design%20with%20racing%20cars%20and%20explosive%20action%20sequences&width=200&height=300&seq=showing5&orientation=portrait",
    },
    {
      id: "26",
      title: "어벤져스: 엔드게임",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Avengers%20Endgame%20superhero%20movie%20poster%20with%20epic%20cosmic%20background%20showcasing%20ultimate%20superhero%20poster%20design%20with%20heroic%20ensemble%20themes&width=200&height=300&seq=showing6&orientation=portrait",
    },
    {
      id: "27",
      title: "조커",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Joker%20psychological%20thriller%20movie%20poster%20with%20dark%20gotham%20background%20showcasing%20disturbing%20character%20study%20poster%20design%20with%20psychological%20thriller%20themes&width=200&height=300&seq=showing7&orientation=portrait",
    },
    {
      id: "28",
      title: "토이 스토리 4",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Toy%20Story%204%20animated%20family%20movie%20poster%20with%20colorful%20playful%20background%20showcasing%20heartwarming%20animated%20poster%20design%20with%20childhood%20nostalgia%20themes&width=200&height=300&seq=showing8&orientation=portrait",
    },
    {
      id: "29",
      title: "라이온 킹",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Lion%20King%20Disney%20movie%20poster%20with%20african%20savanna%20background%20showcasing%20majestic%20animated%20poster%20design%20with%20wildlife%20and%20coming-of-age%20themes&width=200&height=300&seq=showing9&orientation=portrait",
    },
    {
      id: "30",
      title: "겨울왕국 2",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Frozen%202%20Disney%20animated%20movie%20poster%20with%20magical%20ice%20kingdom%20background%20showcasing%20enchanting%20animated%20poster%20design%20with%20winter%20fantasy%20themes&width=200&height=300&seq=showing10&orientation=portrait",
    },
  ];

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const handlePreferenceTest = () => {
    navigate("/test/preview");
  };

  const handleServiceDescription = () => {
    setIsServiceModalOpen(true);
  };

  const MovieSection = ({
    title,
    movies,
  }: {
    title: string;
    movies: any[];
  }) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold mb-4 text-center">{title}</h3>
      <div className="hlist pb-2">
        <div className="flex space-x-3 pl-4 pr-4 md:pl-[calc((100%-640px)/2)] md:pr-[calc((100%-640px)/2)] lg:pl-[calc((100%-800px)/2)] lg:pr-[calc((100%-800px)/2)]">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterUrl={movie.posterUrl}
              onClick={() => handleMovieClick(movie.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Image */}
      <div className="flex justify-center py-2 px-4">
        <div className="relative w-full max-w-md bg-custom-sky rounded-lg  flex justify-center aspect-[8/7] items-center">
          <img
      src={mohaMainImage}
      alt="Moha Main"
      className="w-full h-full object-cover rounded-lg"
    />
          <div className="absolute bottom-2 left-2 text-white text-sm px-3 py-1">
            취향과 상황을 분석해
            <br />
            <span className="font-bold">나에게 딱 맞는 <br/> 영화 추천</span> 받기
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* 취향 검사 버튼 */}
        <div className="text-center mb-12">
          <Button
            onClick={handlePreferenceTest}
            text="영화 취향 테스트↗"
            variant="primary"
            // className="px-8 py-3 rounded-full font-medium text-base whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
          />
        </div>

        {/* 영화 리스트 섹션들 */}
        <RowMovieSection title="인기 급상승 영화" movies={weeklyRankingMovies} onMovieClick={handleMovieClick} />
        <RowMovieSection title="찜 순위 " movies={upcomingMovies} onMovieClick={handleMovieClick} />
        <RowMovieSection title="현재 상영중" movies={nowShowingMovies} onMovieClick={handleMovieClick} />
      </div>

      {/* Service Description Modal */}
      <ServiceDescriptionModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onStartTest={handlePreferenceTest}
      />
    </div>
  );
}
