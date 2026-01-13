'use client';

import { create } from 'zustand';
import type { AuthState, AuthActions, AuthUser } from '../types';

const initialState: AuthState = {
  user: null,
  isLoading: false,
  isError: false,
  error: null,
};

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
  ...initialState,

  setUser: (user: AuthUser | null) => {
    set({ user, isError: false, error: null });
  },

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },

  setError: (error: string | null) => {
    set({ isError: !!error, error });
  },

  reset: () => {
    set(initialState);
  },
}));
