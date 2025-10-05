import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

interface View {
  id: string;
  name: string;
  lastUpdated: string;
  playersCount: number;
  status: string;
}

export const useViews = () => {
  return useQuery<View[]>({ 
    queryKey: ['views'],
    queryFn: async () => {
      const response = await api.get('/views');
      return response.data;
    },
  });
};
