// frontend/src/types/movie/ProgressBar.tsx

{/*
  slug : test/question 경로에서 사용
  current: 현재 진행 상태
  total: 총 진행 상태
*/}
export interface ProgressBarProps {
    current: number;
    total: number;
    /** 상단에 진행 개수 텍스트를 표시할지 여부 (기본 true) */
    showCounter?: boolean;
}