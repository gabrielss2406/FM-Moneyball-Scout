import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAnalysisStore } from '@/store/analysisStore';
import api from '@/lib/api';

interface AnalysisPayload {
  players: any[];
  viewId?: string;
  observations?: string;
}

export const useAnalyzeWithAI = () => {
  const setAnalysisData = useAnalysisStore((state) => state.setAnalysisData);
  const queryClient = useQueryClient();

  const { mutateAsync: analyze, isPending: isLoading, error } = useMutation({
    mutationFn: async ({ players, viewId, observations }: AnalysisPayload) => {
      if (!viewId) {
        throw new Error('View ID is required for analysis');
      }

      const response = await api.post(`/views/${viewId}/insights`, {
        player_data: players,
        observations: observations,
      });
      
      return response.data.insights.insights_data.output;
    },
    onSuccess: (data) => {
      setAnalysisData(data);
      queryClient.invalidateQueries({ queryKey: ['usageInsights'] });
      console.log("AI Analysis complete:", data);
    },
    onError: (e) => {
      console.error("AI Analysis failed:", e);
    },
  });

  return { analyze, isLoading, error };
};
