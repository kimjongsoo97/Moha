// frontend/src/components/container/MyPreferenceResult.tsx

import UserFeatureSection from '../section/UserFeatureSection';
import type { MoviePersonalityType } from '../../types/movie/MoviePersonalityType';

interface MyPreferenceResultProps {
  result: MoviePersonalityType;
}

export default function MyPreferenceResult({ result }: MyPreferenceResultProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
      <h1 className="text-xl font-bold text-gray-900 text-center mb-6">
        나의 영화 취향은?
      </h1>

      {/* 결과 유형 */}
      <div className="text-center mb-6">
        <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mx-auto mb-4 overflow-hidden">
          <img 
            src={result.imagePath}
            alt={result.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <h2 className="text-2xl font-bold text-blue-600 mb-2">
          {result.emoji} {result.name}
        </h2>
        <p className="text-gray-700 leading-relaxed">{result.description}</p>
      </div>

      {/* 유형별 특징 키워드*/}
      <UserFeatureSection items={result.characteristics} />
    </div>
  );
}