// frontend/src/constants/MoviePersonalityData.ts

import { RECOMMENDED_MOVIES } from './RecommendMovie';
import { PERSONALITY_FEATURES } from './Myfeature';
import type { MoviePersonalityType } from '../types/movie/MoviePersonalityType';

export const MOVIE_PERSONALITY_TYPES: MoviePersonalityType[] = [
  {
    id: 'detective',
    name: '숨은 떡밥탐정',
    emoji: '🔍',
    description: '복선과 의미를 끝까지 추적하는 탐정형 관객',
    characteristics: PERSONALITY_FEATURES.detective,
    imagePath: '/src/assets/test-result-img/반전예언가모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.detective,
    compatibility: {
      best: { type: 'artist', percentage: 92 },
      good: { type: 'twist', percentage: 85 },
      worst: { type: 'comedy', percentage: 35 }
    }
  },
  {
    id: 'artist',
    name: '괴짜 예술가',
    emoji: '🎨',
    description: '난해하고 실험적인 작품에서 희열을 느끼는 타입',
    characteristics: PERSONALITY_FEATURES.artist,
    imagePath: '/src/assets/test-result-img/괴짜모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.artist,
    compatibility: {
      best: { type: 'detective', percentage: 92 },
      good: { type: 'twist', percentage: 78 },
      worst: { type: 'blockbuster', percentage: 28 }
    }
  },
  {
    id: 'blockbuster',
    name: '핫한 흥행헌터',
    emoji: '🍿',
    description: '개봉작·프랜차이즈를 누구보다 먼저 즐기는 타입',
    characteristics: PERSONALITY_FEATURES.blockbuster,
    imagePath: '/src/assets/test-result-img/흥행모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.blockbuster,
    compatibility: {
      best: { type: 'comedy', percentage: 88 },
      good: { type: 'action', percentage: 82 },
      worst: { type: 'artist', percentage: 28 }
    }
  },
  {
    id: 'twist',
    name: '집요 반전예언가',
    emoji: '🧩',
    description: '결말을 예측하고 반전을 즐기는 두뇌파 관객',
    characteristics: PERSONALITY_FEATURES.twist,
    imagePath: '/src/assets/test-result-img/반전예언가모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.twist,
    compatibility: {
      best: { type: 'detective', percentage: 85 },
      good: { type: 'artist', percentage: 78 },
      worst: { type: 'romantic', percentage: 42 }
    }
  },
  {
    id: 'romantic',
    name: '순수 심쿵러',
    emoji: '💖',
    description: '감정 몰입과 눈물 버튼에 약한 순수 감성형',
    characteristics: PERSONALITY_FEATURES.romantic,
    imagePath: '/src/assets/test-result-img/로맨스모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.romantic,
    compatibility: {
      best: { type: 'fantasy', percentage: 90 },
      good: { type: 'comedy', percentage: 75 },
      worst: { type: 'twist', percentage: 42 }
    }
  },
  {
    id: 'action',
    name: '광속 액션마니아',
    emoji: '⚡',
    description: '쿵쾅·폭발 없는 영화는 못 보는 액션 중독러',
    characteristics: PERSONALITY_FEATURES.action,
    imagePath: '/src/assets/test-result-img/액션모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.action,
    compatibility: {
      best: { type: 'blockbuster', percentage: 82 },
      good: { type: 'comedy', percentage: 78 },
      worst: { type: 'romantic', percentage: 38 }
    }
  },
  {
    id: 'fantasy',
    name: '꿈꾸는 판타지드리머',
    emoji: '🌌',
    description: '현실보다 이세계를 탐험하는 상상력형 관객',
    characteristics: PERSONALITY_FEATURES.fantasy,
    imagePath: '/src/assets/test-result-img/판타지모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.fantasy,
    compatibility: {
      best: { type: 'romantic', percentage: 90 },
      good: { type: 'comedy', percentage: 72 },
      worst: { type: 'artist', percentage: 45 }
    }
  },
  {
    id: 'comedy',
    name: '유쾌 꿀잼러버',
    emoji: '🤣',
    description: '심오한 건 귀찮고 웃기면 무조건 OK인 타입',
    characteristics: PERSONALITY_FEATURES.comedy,
    imagePath: '/src/assets/test-result-img/코믹모하.png',
    recommendedMovies: RECOMMENDED_MOVIES.comedy,
    compatibility: {
      best: { type: 'blockbuster', percentage: 88 },
      good: { type: 'action', percentage: 78 },
      worst: { type: 'detective', percentage: 35 }
    }
  }
];
