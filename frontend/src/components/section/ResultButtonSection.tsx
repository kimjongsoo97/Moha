import Button from '../common/Button';

interface ResultButtonSectionProps {
  onDetailedRecommendation: () => void;
  onShareResult: () => void;
  onRetakeTest: () => void;
  onSaveResult?: () => void;
  showSaveButton?: boolean;
  isCapturing?: boolean;
  className?: string;
}

/**
 * 취향 검사 결과 페이지의 액션 버튼들을 그룹화한 섹션 컴포넌트
 * 
 * @description
 * 사용자가 취향 검사 결과를 바탕으로 할 수 있는 주요 액션들을 버튼으로 제공합니다.
 * 상세 추천, 결과 공유, 재검사 등의 기능을 세로로 나열하여 표시합니다.
 * 
 * @components
 * - Button: 재사용 가능한 버튼 컴포넌트 (3개 사용)
 * 
 * @features
 * - 더 자세한 추천받기 (초록색 버튼)
 * - 결과 공유하기 (노란색 버튼) 
 * - 다시 검사하기 (파란색 버튼)
 * - 각 버튼별 고유한 색상과 호버 효과
 * - 세로 배치로 사용자 경험 최적화
 * 
 * @param {function} onDetailedRecommendation - 상세 추천 버튼 클릭 시 호출되는 콜백
 * @param {function} onShareResult - 결과 공유 버튼 클릭 시 호출되는 콜백
 * @param {function} onRetakeTest - 재검사 버튼 클릭 시 호출되는 콜백
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 액션 버튼 섹션 컴포넌트
 */
export default function ResultButtonSection({ 
  onDetailedRecommendation, 
  onShareResult, 
  onRetakeTest,
  onSaveResult,
  showSaveButton = false,
  isCapturing = false,
  className = '' 
}: ResultButtonSectionProps) {
  return (
    <div className={`space-y-4 px-4 ${className}`}>
      <Button 
        onClick={onDetailedRecommendation} 
        text="더 자세한 영화 추천받기" 
        variant='primary'
        disabled={isCapturing}
      />
      {isCapturing ? (
        <div className="h-14 w-full text-lg py-3 px-8 rounded-lg font-bold transition-colors whitespace-nowrap bg-transparent border border-custom-red text-custom-red opacity-80 cursor-not-allowed flex items-center justify-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
          이미지 저장 중...
        </div>
      ) : (
        <Button 
          onClick={onShareResult} 
          text="결과 이미지 저장하기"
          variant='empty'
        />
      )}
      <Button 
        onClick={onRetakeTest} 
        text="다시 검사하기" 
        variant='ghost'
        className={`border border-custom-darkgray ${isCapturing ? "opacity-50 cursor-not-allowed" : ""}`}
        disabled={isCapturing}
      />
      {showSaveButton && onSaveResult && (
        <Button
          onClick={onSaveResult}
          text="프로필 업데이트 하기"
          variant="primary"
          disabled={isCapturing}
        />
      )}
    </div>
  );
}
