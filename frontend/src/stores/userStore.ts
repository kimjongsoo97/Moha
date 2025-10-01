// src/stores/userStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// 통합 User 타입 (과거/현재 모두 커버)
export interface User {
  id?: string | number;
  email?: string | null;
  nickname: string | null;
  provider: "GOOGLE" | "LOCAL";
  profileUrl?: string | null;
}

// (과거 호환용) 토큰 타입 — HttpOnly로 바뀌어도 타입은 남겨둠
export interface Tokens {
  accessToken: string | null;
  refreshToken?: string | null;
}

interface UserState {
  // 상태
  isLogin: boolean;
  user: User | null;
  prevPath: string | "/";

  // (선택) 레거시 토큰을 저장해야 하는 코드가 남아있을 수 있어 유지 (실사용 X)
  tokens: Tokens | null;

  // 액션
  setLogin: (user: User) => void;
  // 레거시 시그니처 호환: login(user, tokens)
  loginLegacy: (legacyUser: { id?: string; email: string; nickname?: string }, tokens?: Tokens | null) => void;

  logout: () => void;
  setPrevPath: (path: string) => void;

  // 부팅/재검증 상태
  _inFlight: boolean;
  isReady: boolean;
  setReady: (ready: boolean) => void;
  bootstrapAuth: () => Promise<void>;
}

function hasPersistedUser(): boolean {
  try {
    const raw = localStorage.getItem("user-store");
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return !!parsed?.state?.user;
  } catch {
    return false;
  }
}

function isSameUser(a: User | null, b: User | null) {
  if (!a || !b) return false;
  return a.id === b.id && a.email === b.email && a.nickname === b.nickname && a.provider === b.provider && a.profileUrl === b.profileUrl;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isLogin: false,
      user: null,
      prevPath: "/",
      tokens: null,

      _inFlight: false,
      isReady: false,

      setReady: (ready) => set({ isReady: ready }),

      setLogin: (user) => set({ isLogin: true, user }),

      // 과거 useAuthStore.login(user, tokens) 호환
      loginLegacy: (legacyUser, tokens = null) => {
        set({
          isLogin: true,
          user: {
            id: legacyUser.id,
            email: legacyUser.email ?? null,
            nickname: legacyUser.nickname ?? null,
            provider: "LOCAL", // 필요하면 서버 값으로 수정
          },
          tokens, // 보관만, 실사용은 하지 않음
        });
      },

      logout: () => set({ isLogin: false, user: null, prevPath: "/", tokens: null }),

      setPrevPath: (path) => set({ prevPath: path || "/" }),

      // 앱 부팅/포커스/보호라우트 진입 시 서버로 "진짜 로그인인지" 확인
      bootstrapAuth: async () => {
        if (get()._inFlight) return;

        if (!get().user && !hasPersistedUser()) {
          set({ isReady: true });
          return;
        }

        set({ _inFlight: true, isReady: false });

        try {
          const base = import.meta.env.DEV ? "" : import.meta.env.VITE_API_URL;

          // 네트워크 정지 대비: 타임아웃/캐시우회
          const ctrl = new AbortController();
          const to = setTimeout(() => ctrl.abort(), 7000);

          const res = await fetch(`${base}/v1/users/me`, { credentials: "include", cache: "no-store", signal: ctrl.signal }).finally(() => clearTimeout(to));

          if (!res.ok) throw new Error(String(res.status));

          const json = await res.json(); // { success, data } or just data
          const d = json?.data ?? json;

          const nextUser: User = {
            id: d?.userId ?? d?.id,
            email: d?.email ?? null,
            nickname: d?.nickname ?? null,
            provider: (d?.type as "GOOGLE" | "LOCAL") ?? "LOCAL",
            profileUrl: d?.profileUrl ?? null,
          };

          const prev = get().user;
          if (!isSameUser(prev, nextUser)) {
            set({ user: nextUser });
          }
          set({ isLogin: true });
        } catch {
          set({ isLogin: false, user: null, tokens: null });
        } finally {
          set({ _inFlight: false, isReady: true });
        }
      },
    }),
    {
      name: "user-store",
      storage: createJSONStorage(() => localStorage),
      // ⛔ isLogin / tokens 는 저장하지 않음 → 항상 서버 재판정
      partialize: (s) => ({ user: s.user, prevPath: s.prevPath }),
      // 하이드레이트 시 무조건 false에서 시작 (초기 깜빡임은 isReady로 제어)
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as any),
        isLogin: false,
        isReady: false,
        tokens: null,
      }),
      // 복원 직후 1회 서버 검증
      // onRehydrateStorage: () => (state) => state?.bootstrapAuth?.(),
    }
  )
);
