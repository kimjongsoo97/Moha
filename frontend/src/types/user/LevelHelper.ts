// Level helpers (maxLevel = 30)
const MAX_LEVEL = 30 as const;
const START = 5;      // LevelProperties.start
const LINEAR = 6.5;   // LevelProperties.linear
const QUAD = 1;       // LevelProperties.quad

/** 해당 레벨에 "도달"하기 위한 누적 레이팅 수 */
export function required(level: number): number {
  const clamped = Math.min(Math.max(1, Math.floor(level)), MAX_LEVEL);
  const x = clamped - 1;
  return Math.ceil(START + LINEAR * x + QUAD * x * x);
}

/** 현재 레벨 → 다음 레벨까지 필요한 레이팅 수 */
export function neededForNextLevel(level: number): number {
  if (level >= MAX_LEVEL) return 0; // 만렙이면 더 필요 없음
  return required(level + 1) - required(level);
}

/** 프로그레스 바 진행도 [0..1]
 *  currentRatings: 누적 레이팅 수
 *  currentLevel:   현재 레벨
 */
export function levelProgress(currentRatings: number, currentLevel: number): number {
  if (currentLevel >= MAX_LEVEL) return 1; // 만렙은 항상 100%
  const prev = required(currentLevel);
  const next = required(currentLevel + 1);
  const denom = Math.max(1, next - prev); // 0분모 방지
  const ratio = (currentRatings - prev) / denom;
  return Math.min(1, Math.max(0, ratio));
}

/** UI용 보조: 진행도 %, 남은 개수, 구간 경계치 */
export function levelProgressInfo(currentRatings: number, currentLevel: number) {
  const atCap = currentLevel >= MAX_LEVEL;
  const prev = required(Math.min(currentLevel, MAX_LEVEL));
  const next = atCap ? prev : required(currentLevel + 1);
  const need = atCap ? 0 : next - prev;
  const doneInBand = atCap ? need : Math.max(0, Math.min(need, currentRatings - prev));
  return {
    percent: atCap ? 100 : Math.round((doneInBand / need) * 100),
    neededForNext: need - doneInBand,
    band: { prevRequired: prev, nextRequired: next },
    atCap,
  };
}