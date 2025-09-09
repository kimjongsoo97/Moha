// frontend/src/components/section/PreferenceChemySection.tsx

import PreferenceChemyCard from '../common/PreferenceChemyCard';
import type { MoviePersonalityType } from '../../types/movie/MoviePersonalityType';

interface PreferenceChemySectionProps {
  result: MoviePersonalityType;
  className?: string;
}

export default function PreferenceChemySection({ result, className = '' }: PreferenceChemySectionProps) {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm ${className}`}>
      <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">다른 유형과의 궁합</h2>
      
      <div className="space-y-4">
        {/* Best 궁합 */}
        <PreferenceChemyCard
          type="best"
          personalityTypeId={result.compatibility.best.type}
          percentage={result.compatibility.best.percentage}
          resultId={result.id}
        />

        {/* Worst 궁합 */}
        <PreferenceChemyCard
          type="worst"
          personalityTypeId={result.compatibility.worst.type}
          percentage={result.compatibility.worst.percentage}
          resultId={result.id}
        />
      </div>
    </div>
  );
}
