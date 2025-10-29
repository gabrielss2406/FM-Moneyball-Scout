import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

interface Insight {
  _id: string;
  view_id: string;
  view_name?: string;
  created_at: string;
  insights_data: {
    output: {
      summary: string;
      top_3_recommended: Array<{
        name: string;
        club: string;
        reason: string;
        positive_points: string[];
        negative_points: string[];
      }>;
      top_3_avoid: Array<{
        name: string;
        club: string;
        reason: string;
        positive_points: string[];
        negative_points: string[];
      }>;
    };
  };
}

export const useInsights = () => {
  return useQuery<Insight[]>({
    queryKey: ['insights'],
    queryFn: async () => {
      const response = await api.get('/insights');
      return response.data.insights;
    },
  });
};
