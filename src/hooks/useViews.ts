import api from '@/lib/api';
import { useQuery } from '@tanstack/react-query';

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
      const data = response.data;

      if (!data.success || !Array.isArray(data.views)) {
        throw new Error('Formato de resposta da API inválido');
      }

      return data.views.map((view) => ({
        id: view._id,
        name: view.filename,
        lastUpdated: view.imported_at,
        playersCount: view.total_players,
        status: view.view_type,
      }));
    },
  });
};
