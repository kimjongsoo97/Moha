// frontend/src/pages/matching/MatchingResult.tsx

import { useNavigate, useLocation } from 'react-router-dom';
import { type ReactElement } from 'react';
import RowMovieSection from '../../components/section/RowMovieSection';
import MatchingResultContainer from '../../components/container/MatchingResultContainer';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/common/Button';

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
  personalityComment: string;
  genreData: { genre: string; score: number }[];
}

/**
 * 친구와 궁합을 보는 결과 페이지입니다.
 * @returns
 */
export default function MatchingResult() {
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const friendEmail = searchParams.get('user');
  const info = searchParams.get('info');

  // TODO: 현재 로그인된 사용자 이메일을 가져오는 로직 필요
  const currentUserEmail = 'test@example.com'; // 목업 데이터

  // TODO: 목업 데이터 -> 백엔드 API 호출 데이터로 변경
  const mockUsers: { [key: string]: UserProfile } = {
    'test@example.com': {
      nickname: '영화마니아박씨',
      email: 'test@example.com',
      profileImage:
        'https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20bright%20smile%20and%20casual%20clothing%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend1&orientation=squarish',
      hashtags: ['#액션러버', '#코미디팬', '#해외영화선호'],
      personalityComment: '액션과 코미디를 사랑하는 활발한 영화 감상자',
      genreData: [
        { genre: '액션', score: 90 },
        { genre: '코미디', score: 75 },
        { genre: 'SF', score: 85 },
        { genre: '어드벤처', score: 80 },
        { genre: '드라마', score: 65 },
        { genre: '로맨스', score: 40 },
        { genre: '스릴러', score: 70 },
      ],
    },
    'friend@example.com': {
      nickname: '시네마틱이',
      email: 'friend@example.com',
      profileImage:
        'https://readdy.ai/api/search-image?query=cheerful%20young%20korean%20person%20profile%20photo%20with%20warm%20expression%20and%20modern%20style%2C%20professional%20headshot%20with%20clean%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend2&orientation=squarish',
      hashtags: ['#인디영화', '#다큐멘터리', '#예술영화'],
      personalityComment: '예술적이고 깊이 있는 영화를 선호하는 감성파',
      genreData: [
        { genre: '액션', score: 95 },
        { genre: '코미디', score: 85 },
        { genre: 'SF', score: 80 },
        { genre: '어드벤처', score: 90 },
        { genre: '드라마', score: 60 },
        { genre: '로맨스', score: 45 },
        { genre: '스릴러', score: 70 },
      ],
    },
  };

  const friendProfile = friendEmail ? mockUsers[friendEmail] : null;
  const currentUserProfile = currentUserEmail
    ? mockUsers[currentUserEmail]
    : null;

  if (
    !friendEmail ||
    !currentUserEmail ||
    !friendProfile ||
    !currentUserProfile
  ) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">
            오류: 프로필 정보를 찾을 수 없습니다.
          </p>
          <p className="text-gray-600 text-sm">
            친구 이메일: {friendEmail || '없음'}
            <br />
            현재 사용자 이메일: {currentUserEmail || '없음'}
            <br />
            친구 프로필 존재: {friendProfile ? '예' : '아니오'}
            <br />
            현재 사용자 프로필 존재: {currentUserProfile ? '예' : '아니오'}
          </p>
          <Button
            onClick={() => navigate('/matching')}
            text="검색으로 돌아가기"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          />
        </div>
      </div>
    );
  }

  const userGenreData = currentUserProfile.genreData;
  const friendGenreData = friendProfile.genreData;

  const bestGenres = userGenreData
    .filter(g => g.score >= 80)
    .map(g => g.genre);
  const worstGenres = userGenreData
    .filter(g => g.score <= 50)
    .map(g => g.genre);

  const foreignMovies = [
    {
      id: '20',
      title: '가디언즈 오브 갤럭시',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Guardians%20of%20the%20Galaxy%20superhero%20space%20adventure%20movie%20poster%20with%20colorful%20cosmic%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20space%20team%20themes&width=200&height=300&seq=foreign1&orientation=portrait',
    },
    {
      id: '21',
      title: '킹스맨',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Kingsman%20action%20spy%20comedy%20movie%20poster%20with%20elegant%20British%20background%20showcasing%20stylish%20movie%20poster%20design%20with%20secret%20agent%20themes&width=200&height=300&seq=foreign2&orientation=portrait',
    },
    {
      id: '22',
      title: '앤트맨',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Ant-Man%20superhero%20comedy%20movie%20poster%20with%20microscopic%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20size-changing%20hero%20themes&width=200&height=300&seq=foreign3&orientation=portrait',
    },
    {
      id: '23',
      title: '아이언맨',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Iron%20Man%20superhero%20movie%20poster%20with%20metallic%20tech%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20high-tech%20armor%20themes&width=200&height=300&seq=foreign4&orientation=portrait',
    },
    {
      id: '24',
      title: '데드풀',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Deadpool%20superhero%20comedy%20movie%20poster%20with%20comic%20book%20background%20showcasing%20irreverent%20movie%20poster%20design%20with%20anti-hero%20themes&width=200&height=300&seq=foreign5&orientation=portrait',
    },
    {
      id: '25',
      title: '스파이더맨',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Spider-Man%20superhero%20movie%20poster%20with%20urban%20cityscape%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20web-slinging%20hero%20themes&width=200&height=300&seq=foreign6&orientation=portrait',
    },
    {
      id: '26',
      title: '토르',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Thor%20superhero%20movie%20poster%20with%20mythological%20Asgard%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20Norse%20god%20themes&width=200&height=300&seq=foreign7&orientation=portrait',
    },
    {
      id: '27',
      title: '캡틴 아메리카',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Captain%20America%20superhero%20movie%20poster%20with%20patriotic%20shield%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20heroic%20American%20themes&width=200&height=300&seq=foreign8&orientation=portrait',
    },
  ];

  const koreanMovies = [
    {
      id: '30',
      title: '기생충',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Parasite%20Korean%20thriller%20drama%20movie%20poster%20with%20dark%20urban%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20class%20conflict%20themes&width=200&height=300&seq=korean1&orientation=portrait',
    },
    {
      id: '31',
      title: '극한직업',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Extreme%20Job%20Korean%20action%20comedy%20movie%20poster%20with%20food%20and%20action%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20undercover%20cop%20themes&width=200&height=300&seq=korean2&orientation=portrait',
    },
    {
      id: '32',
      title: '신과함께',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Along%20with%20the%20Gods%20Korean%20fantasy%20drama%20movie%20poster%20with%20afterlife%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20mythology%20themes&width=200&height=300&seq=korean3&orientation=portrait',
    },
    {
      id: '33',
      title: '부산행',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Train%20to%20Busan%20Korean%20zombie%20thriller%20movie%20poster%20with%20dark%20apocalyptic%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20zombie%20horror%20themes&width=200&height=300&seq=korean4&orientation=portrait',
    },
    {
      id: '34',
      title: '명량',
      posterUrl:
        'https://readdy.ai/api/search-image?query=The%20Admiral%20Korean%20historical%20war%20movie%20poster%20with%20naval%20battle%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20epic%20war%20themes&width=200&height=300&seq=korean5&orientation=portrait',
    },
    {
      id: '35',
      title: '베테랑',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Veteran%20Korean%20action%20crime%20movie%20poster%20with%20gritty%20urban%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20cop%20action%20themes&width=200&height=300&seq=korean6&orientation=portrait',
    },
    {
      id: '36',
      title: '암살',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Assassination%20Korean%20historical%20action%20movie%20poster%20with%20independence%20movement%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20resistance%20themes&width=200&height=300&seq=korean7&orientation=portrait',
    },
    {
      id: '37',
      title: '국제시장',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Ode%20to%20My%20Father%20Korean%20family%20drama%20movie%20poster%20with%20nostalgic%20historical%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20family%20saga%20themes&width=200&height=300&seq=korean8&orientation=portrait',
    },
  ];

  const togetherMovies = [
    {
      id: '40',
      title: '어벤져스',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Avengers%20superhero%20action%20movie%20poster%20with%20dramatic%20heroic%20background%20showcasing%20epic%20movie%20poster%20design%20with%20superhero%20team%20composition&width=200&height=300&seq=together1&orientation=portrait',
    },
    {
      id: '41',
      title: '토이 스토리',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Toy%20Story%20animated%20movie%20poster%20with%20colorful%20playroom%20background%20showcasing%20Pixar%20movie%20poster%20design%20with%20toy%20adventure%20themes&width=200&height=300&seq=together2&orientation=portrait',
    },
    {
      id: '42',
      title: '겨울왕국',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Frozen%20animated%20movie%20poster%20with%20magical%20winter%20background%20showcasing%20Disney%20movie%20poster%20design%20with%20ice%20and%20snow%20themes&width=200&height=300&seq=together3&orientation=portrait',
    },
    {
      id: '43',
      title: '인셉션',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Inception%20sci-fi%20thriller%20movie%20poster%20with%20dream-like%20surreal%20background%20showcasing%20complex%20movie%20poster%20design%20with%20mind-bending%20themes&width=200&height=300&seq=together4&orientation=portrait',
    },
    {
      id: '44',
      title: '다크 나이트',
      posterUrl:
        'https://readdy.ai/api/search-image?query=The%20Dark%20Knight%20superhero%20crime%20movie%20poster%20with%20dark%20Gotham%20background%20showcasing%20Batman%20movie%20poster%20design%20with%20vigilante%20themes&width=200&height=300&seq=together5&orientation=portrait',
    },
    {
      id: '45',
      title: '포레스트 검프',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Forrest%20Gump%20drama%20movie%20poster%20with%20American%20historical%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20life%20journey%20themes&width=200&height=300&seq=together6&orientation=portrait',
    },
    {
      id: '46',
      title: '라라랜드',
      posterUrl:
        'https://readdy.ai/api/search-image?query=La%20La%20Land%20musical%20romance%20movie%20poster%20with%20dreamy%20Los%20Angeles%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20jazz%20and%20dance%20themes&width=200&height=300&seq=together7&orientation=portrait',
    },
    {
      id: '47',
      title: '인터스텔라',
      posterUrl:
        'https://readdy.ai/api/search-image?query=Interstellar%20sci-fi%20space%20movie%20poster%20with%20cosmic%20galaxy%20background%20showcasing%20epic%20movie%20poster%20design%20with%20space%20exploration%20themes&width=200&height=300&seq=together8&orientation=portrait',
    },
  ];

  // Spider Chart 생성 함수
  const createSpiderChartPath = (genreData: any[], color: string) => {
    const centerX = 100;
    const centerY = 100;
    const radius = 60;
    const angleStep = (2 * Math.PI) / genreData.length;

    let pathData = '';

    genreData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const normalizedScore = item.score / 100;
      const x = centerX + Math.cos(angle) * radius * normalizedScore;
      const y = centerY + Math.sin(angle) * radius * normalizedScore;

      if (index === 0) {
        pathData += `M ${x} ${y}`;
      } else {
        pathData += ` L ${x} ${y}`;
      }
    });

    pathData += ' Z';
    return pathData;
  };

  const createGridLines = () => {
    const centerX = 100;
    const centerY = 100;
    const radius = 60;
    const angleStep = (2 * Math.PI) / userGenreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

    const lines: ReactElement[] = [];

    gridLevels.forEach((level, levelIndex) => {
      let pathData = '';
      for (let i = 0; i <= userGenreData.length; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius * level;
        const y = centerY + Math.sin(angle) * radius * level;

        if (i === 0) {
          pathData += `M ${x} ${y}`;
        } else {
          pathData += ` L ${x} ${y}`;
        }
      }
      lines.push(
        <path
          key={`circle-${levelIndex}`}
          d={pathData}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />,
      );
    });

    userGenreData.forEach((_, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      lines.push(
        <line
          key={`line-${index}`}
          x1={centerX}
          y1={centerY}
          x2={x}
          y2={y}
          stroke="#e5e7eb"
          strokeWidth="1"
        />,
      );
    });

    return lines;
  };

  const getGenreLabels = () => {
    const centerX = 100;
    const centerY = 100;
    const radius = 75;
    const angleStep = (2 * Math.PI) / userGenreData.length;

    return userGenreData.map((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      return (
        <text
          key={item.genre}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-xs fill-gray-700"
        >
          {item.genre}
        </text>
      );
    });
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  // TODO : 궁합 공유 기능 구현
  const handleShareCompatibility = () => {
    alert('궁합 결과를 공유했습니다!');
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합 결과" />
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 궁합 결과 카드 */}
        <MatchingResultContainer
          user2={friendProfile.nickname}
          userGenreData={userGenreData}
          friendGenreData={friendGenreData}
          bestGenres={bestGenres}
          worstGenres={worstGenres}
          onShareCompatibility={handleShareCompatibility}
          createSpiderChartPath={createSpiderChartPath}
          createGridLines={createGridLines}
          getGenreLabels={getGenreLabels}
          info={info || ''}
          currentUserEmail={currentUserEmail}
          currentUserProfile={currentUserProfile}
          friendProfile={friendProfile}
        />

        {/* 궁합 결과 저장하기 버튼 */}
        <div className="mt-8 mb-8 max-w-md mx-auto">
          <Button
            onClick={() => alert('궁합 결과 저장하기 기능 구현 예정!')}
            text="궁합 결과 저장하기"
            variant="primary"
          />
        </div>

        {/* 함께 볼 영화 추천 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            함께 볼 추천 영화
          </h2>

          {/* 해외 영화 */}
          <RowMovieSection
            title="해외 영화"
            titleClassName="inline-block bg-red-100 text-custom-red text-md px-3 py-1 mx-2 mb-3 rounded-lg"
            movies={foreignMovies}
            onMovieClick={handleMovieClick}
          />

          {/* 국내 영화 */}
          <RowMovieSection
            title="국내 영화"
            titleClassName="inline-block bg-red-100 text-custom-red text-md px-3 py-1 mx-2 mb-3 rounded-lg"
            movies={koreanMovies}
            onMovieClick={handleMovieClick}
          />

          {/* 함께 본 재미있는 영화 */}
          <RowMovieSection
            title="둘 다 재밌게 본 영화"
            movies={togetherMovies}
            onMovieClick={handleMovieClick}
          />
        </div>
      </div>
    </div>
  );
}
