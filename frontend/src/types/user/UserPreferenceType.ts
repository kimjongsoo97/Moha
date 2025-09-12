// frontend/src/types/user/UserPreferenceType.ts

{/* 
  slug : test/result 경로에서 사용
  type : 영화 취향 테스트 결과 타입
  description : 영화 취향 테스트 결과 설명
  characteristics : 영화 취향 테스트 결과 특성
  compatibility : 영화 취향 테스트 결과 호환성
    best : 영화 취향 테스트 결과 최적 타입
    good : 영화 취향 테스트 결과 양호 타입
    worst : 영화 취향 테스트 결과 최악 타입
*/}
export interface UserPreferenceType {
  type: string;
  description: string;
  characteristics: string[];
  compatibility: {
    best: { type: string; percentage: number };
    good: { type: string; percentage: number };
    worst: { type: string; percentage: number };
  }
}