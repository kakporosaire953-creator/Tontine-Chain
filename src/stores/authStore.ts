import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('tontine_token') || localStorage.getItem('authToken'),
  isAuthenticated: !!(localStorage.getItem('tontine_token') || localStorage.getItem('authToken')),
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setToken: (token) => {
    if (token) {
      localStorage.setItem('tontine_token', token);
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('tontine_token');
      localStorage.removeItem('authToken');
    }
    set({ token, isAuthenticated: !!token });
  },
  
  logout: () => {
    localStorage.removeItem('tontine_token');
    localStorage.removeItem('authToken');
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
