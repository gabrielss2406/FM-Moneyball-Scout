import { useState } from 'react';
import { AnalysisData } from '@/types/components/insights';
import { useAnalysisStore } from '@/store/analysisStore';

export const useAnalyzeWithAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const setAnalysisData = useAnalysisStore((state) => state.setAnalysisData);

  const analyze = async (players: any[], viewId?: string, observations?: string) => {
    console.log("Analyzing players with AI:", players);
    console.log("View ID:", viewId);
    console.log("Observations:", observations);
    setIsLoading(true);
    setError(null);
    try {
      // Mocking API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mockAnalysisData: AnalysisData = {
        summary: "This is a summary of the analysis.",
        top_3_recommended: [
          {
            name: "Player A",
            club: "Club X",
            reason: "He is a very good player.",
            positive_points: ["Good pace", "Excellent finishing"],
            negative_points: ["Weak in the air"],
          },
          {
            name: "Player B",
            club: "Club Y",
            reason: "He is a solid choice.",
            positive_points: ["Great leadership"],
            negative_points: ["Very slow"],
          },
        ],
        top_3_avoid: [
          {
            name: "Player C",
            club: "Club Z",
            reason: "He is not recommended.",
            positive_points: ["Good positioning"],
            negative_points: ["Injury prone", "Poor work rate"],
          },
        ],
      };

      setAnalysisData(mockAnalysisData);
      console.log("AI Analysis complete:", mockAnalysisData);
    } catch (e) {
      setError(e as Error);
      console.error("AI Analysis failed:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return { analyze, isLoading, error };
};
