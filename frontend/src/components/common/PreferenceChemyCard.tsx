// frontend/src/components/common/PreferenceChemyCard.tsx

import { COMPATIBILITY_DESCRIPTIONS, PERSONALITY_IMAGES, PERSONALITY_NAMES } from '../../constants/CompatibilityData';

interface PreferenceChemyCardProps {
  type: 'best' | 'worst';
  personalityTypeId: string;
  percentage: number;
  resultId: string;
}

export default function PreferenceChemyCard({ 
  type, 
  personalityTypeId, 
  percentage, 
  resultId 
}: PreferenceChemyCardProps) {
  const isBest = type === 'best';
  const bgColor = isBest ? 'bg-green-50' : 'bg-red-50';
  const iconBgColor = isBest ? 'bg-green-100' : 'bg-red-100';
  const textColor = isBest ? 'text-green-800' : 'text-red-800';
  const percentageColor = isBest ? 'text-green-600' : 'text-red-600';
  const descriptionColor = isBest ? 'text-green-700' : 'text-red-700';

  const personalityName = PERSONALITY_NAMES[personalityTypeId as keyof typeof PERSONALITY_NAMES];
  const imagePath = PERSONALITY_IMAGES[personalityTypeId as keyof typeof PERSONALITY_IMAGES];
  const description = COMPATIBILITY_DESCRIPTIONS[type];

  return (
    <div className={`${bgColor} rounded-lg p-4`}>
      <div className="flex items-center mb-3">
        <div className={`w-16 h-16 ${iconBgColor} rounded-full overflow-hidden mr-4`}>
          <img 
            src={imagePath}
            alt={personalityName}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className={`font-bold ${textColor} text-lg`}>{personalityName}</h3>
            <div className={`text-2xl font-bold ${percentageColor}`}>
              {percentage}%
            </div>
          </div>
          <p className={`${descriptionColor} text-sm`}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
