import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export interface Insight {
  _id: string;
  view_id: string;
  user_email: string;
  created_at: string;
  insights_data: {
    output: {
      summary: string;
      top_3_recommended: PlayerRecommendation[];
      top_3_avoid: PlayerRecommendation[];
    };
  };
}

export interface PlayerRecommendation {
  name: string;
  club: string;
  positive_points: string[];
  negative_points: string[];
  reason: string;
}

export const useInsights = () => {
  return useQuery<Insight[]>({ // Specify the type of data the query will return
    queryKey: ['insights'],
    queryFn: async () => {
      const response = await api.get('/insights');
      return response.data.insights;
    },
  });
};
