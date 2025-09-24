import { create } from "zustand";

interface User {
    id?: string;
    email: string;
    nickname?: string;
}

interface Tokens {
    accessToken: string | null;
    refreshToken?: string | null;
}

interface AuthState {
    user: User | null;
    tokens: Tokens | null;
    login: (user: User, tokens: Tokens) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    tokens: null,

    login: (user, tokens) =>
        set(() => ({
            user,
            tokens,
        })),

    logout: () =>
        set(() => ({
            user: null,
            tokens: null,
        })),
}));
