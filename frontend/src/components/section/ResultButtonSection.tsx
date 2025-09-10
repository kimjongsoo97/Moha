// frontend/src/components/section/ResultButtonSection.tsx

import Button from '../common/Button';

interface ResultButtonSectionProps {
  onDetailedRecommendation: () => void;
  onShareResult: () => void;
  onRetakeTest: () => void;
  className?: string;
}

export default function ResultButtonSection({ 
  onDetailedRecommendation, 
  onShareResult, 
  onRetakeTest,
  className = '' 
}: ResultButtonSectionProps) {
  return (
    <div className={`space-y-3 px-4 ${className}`}>
      <Button 
        onClick={onDetailedRecommendation} 
        text="더 자세한 추천받기" 
        className="bg-green-600 text-white hover:bg-green-700"
      />
      <Button 
        onClick={onShareResult} 
        text="결과 공유하기" 
        className="bg-yellow-500 text-white hover:bg-yellow-600"
      />
      <Button 
        onClick={onRetakeTest} 
        text="다시 검사하기" 
        className="bg-blue-600 text-white hover:bg-blue-700"
      />
    </div>
  );
}
