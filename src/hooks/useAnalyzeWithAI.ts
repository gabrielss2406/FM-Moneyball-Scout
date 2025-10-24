import { useState } from 'react';

export const useAnalyzeWithAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<any>(null);

  const analyze = async (players: any[]) => {
    console.log("Analyzing players with AI:", players);
    setIsLoading(true);
    setError(null);
    try {
      // Mocking API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const result = {
        analysis: "This is a mock AI analysis.",
        bestPlayer: players.length > 0 ? players[0] : null,
      };
      setData(result);
      console.log("AI Analysis complete:", result);
    } catch (e) {
      setError(e as Error);
      console.error("AI Analysis failed:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return { analyze, isLoading, error, data };
};
