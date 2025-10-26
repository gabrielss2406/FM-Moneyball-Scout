import { create } from 'zustand';
import { AnalysisData } from '@/types/components/insights';

interface AnalysisStore {
  analysisData: AnalysisData | null;
  setAnalysisData: (data: AnalysisData) => void;
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  analysisData: null,
  setAnalysisData: (data) => set({ analysisData: data }),
}));
