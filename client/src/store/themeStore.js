import { create } from 'zustand';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';
  const saved = localStorage.getItem('msr-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return 'light';
};

export const useThemeStore = create((set) => ({
  theme: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('msr-theme', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return { theme: next };
    }),
  initTheme: () => {
    const t = getInitialTheme();
    document.documentElement.classList.toggle('dark', t === 'dark');
    set({ theme: t });
  },
}));
