// frontend/src/types/movie/ProgressBar.tsx

{/*
  slug : test/question 경로에서 사용
  current: 현재 진행 상태
  total: 총 진행 상태
*/}
export interface ProgressBarProps {
    current: number;
    total: number;
}