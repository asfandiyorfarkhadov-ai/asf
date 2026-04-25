import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as authApi from '@/api/auth.api';
import { usersApi } from '@/api/users.api';
export const useAuthStore = create()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isLoading: false,
      setSession: (data) =>
        set({
          user: data.user,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        }),
      clear: () => set({ user: null, accessToken: null, refreshToken: null }),
      initialize: async () => {
        const token = get().accessToken;
        if (!token) return;
        try {
          const user = await usersApi.me();
          set({ user });
        } catch {
          get().clear();
        }
      },
      login: async (identifier, password) => {
        set({ isLoading: true });
        try {
          const data = await authApi.login(identifier, password);
          get().setSession(data);
        } finally {
          set({ isLoading: false });
        }
      },
      register: async (input) => {
        set({ isLoading: true });
        try {
          const data = await authApi.register(input);
          get().setSession(data);
        } finally {
          set({ isLoading: false });
        }
      },
      logout: async () => {
        const token = get().refreshToken;
        if (token) {
          await authApi.logout(token).catch(() => undefined);
        }
        get().clear();
      },
      updateProfile: async (input) => {
        const updated = await usersApi.updateMe(input);
        set({ user: updated });
      },
    }),
    {
      name: 'sf-auth',
      partialize: (s) => ({
        accessToken: s.accessToken,
        refreshToken: s.refreshToken,
        user: s.user,
      }),
    },
  ),
);
