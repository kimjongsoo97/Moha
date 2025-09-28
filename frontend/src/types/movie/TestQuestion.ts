// frontend/src/types/movie/TestQuestion.tsx

{/*
  slug : test/question 경로에서 사용
  id: 문제 번호
  question: 문제 내용
  optionA: 문제 선택지 A
  optionB: 문제 선택지 B
*/}
export interface TestQuestionProps {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
}