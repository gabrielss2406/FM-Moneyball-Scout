import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { usePlayerStore } from '@/store/playerStore';
import { Player } from '@/types/store';

const fetchPlayers = async (filters: any, searchTerm: string): Promise<Player[]> => {
  const params = new URLSearchParams();

  // Append filters to params
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== '' && value !== null) {
      params.append(key, String(value));
    }
  }

  // Append search term if it exists
  if (searchTerm) {
    params.append('name', searchTerm);
  }

  const { data } = await api.get('/players', { params });
  return data;
};

export const usePlayers = () => {
  const { appliedFilters, searchTerm } = usePlayerStore();

  return useQuery<Player[], Error>({
    queryKey: ['players', appliedFilters, searchTerm],
    queryFn: () => fetchPlayers(appliedFilters, searchTerm),
  });
};
