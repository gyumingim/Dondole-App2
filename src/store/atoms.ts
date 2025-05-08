
import { atom } from 'jotai';

// User state
export const userAtom = atom<{
  loggedIn: boolean;
  userId: string | null;
  username: string | null;
  userType: 'user' | 'guardian' | null;
}>({
  loggedIn: false,
  userId: null,
  username: null,
  userType: null,
});

// Financial data
export const balanceAtom = atom<number>(50423);
export const expensesAtom = atom<Array<{id: string; title: string; amount: number; date: string; category: string}>>([]);
export const incomesAtom = atom<Array<{id: string; title: string; amount: number; date: string; category: string}>>([]);

// Settings
export const themeAtom = atom<'light' | 'dark'>('light');
