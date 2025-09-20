import { create } from 'zustand';

export interface Portfolio {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  talent: string;
  reason: string;
  major: string;
  faculty: string;
  university: string;
  imageUrl?: string;
  activities?: string[]; // เก็บ base64 ของรูปกิจกรรม
  awards?: string[];     // เก็บ base64 ของรูปรางวัล
  works?: string[];      // เก็บ base64 ของรูปผลงาน
}

interface PortfolioStore {
  portfolios: Portfolio[];
  addPortfolio: (portfolio: Portfolio) => void;
  getPortfolioById: (id: string) => Portfolio | undefined;
}

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  portfolios: [],
  addPortfolio: (portfolio) => set((state) => ({ portfolios: [...state.portfolios, portfolio] })),
  getPortfolioById: (id) => get().portfolios.find((p) => p.id === id),
}));
