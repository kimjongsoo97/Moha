import Button from '../common/Button';

interface ResultButtonSectionProps {
  onDetailedRecommendation: () => void;
  onShareResult: () => void;
  onRetakeTest: () => void;
  onSaveResult?: () => void;
  showSaveButton?: boolean;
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
  className = '' 
}: ResultButtonSectionProps) {
  return (
    <div className={`space-y-4 px-4 ${className}`}>
      <Button 
        onClick={onDetailedRecommendation} 
        text="더 자세한 영화 추천받기" 
        variant='primary'
      />
      <Button 
        onClick={onShareResult} 
        text="결과 공유하기" 
        variant='empty'
      />
      <Button 
        onClick={onRetakeTest} 
        text="다시 검사하기" 
        variant='ghost'
        className='border border-custom-darkgray'
      />
      {showSaveButton && onSaveResult && (
        <Button
          onClick={onSaveResult}
          text="취향 저장하기"
          variant="primary"
        />
      )}
    </div>
  );
}
