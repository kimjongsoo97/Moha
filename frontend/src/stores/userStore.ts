// src/stores/userStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  nickname: string | null;
  provider:  'GOOGLE' | 'LOCAL';
}

interface UserState {
  // 로그인 여부
  isLogin: boolean;
  // 로그인 시 유저 정보
  user: User | null;
  // 이전 페이지 경로
  prevPath: string | '/';

  // === Actions ===
  setLogin: (user: User) => void;
  logout: () => void;
  setPrevPath: (path: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isLogin: false,
      user: null,
      prevPath: '/',

      // 로그인 시 유저 정보와 로그인 상태를 갱신
      setLogin: (user) =>
        set(() => ({
          isLogin: true,
          user,
        })),

      // 로그아웃 시 초기 상태로 리셋
      logout: () =>
        set(() => ({
          isLogin: false,
          user: null,
          prevPath: '/',
        })),

      // 이전 경로 저장
      setPrevPath: (path) =>
        set(() => ({
          prevPath: path || '/',
        })),
    }),
    {
      name: 'user-store', // 로컬스토리지 key
      partialize: (state) => ({
        isLogin: state.isLogin,
        user: state.user,
        prevPath: state.prevPath,
      }),
    }
  )
);
