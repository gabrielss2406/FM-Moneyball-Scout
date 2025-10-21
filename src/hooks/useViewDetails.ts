import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { View } from "@/types/store";
import { usePlayerStore } from "@/store/playerStore";

const fetchViewDetails = async (viewId: string, filters: any, searchTerm: string): Promise<View> => {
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

  const response = await api.get(`/views/${viewId}`, { params });
  return response.data;
};

export const useViewDetails = (viewId: string) => {
  const { appliedFilters, searchTerm } = usePlayerStore();

  return useQuery<View, Error>({
    queryKey: ["viewDetails", viewId, appliedFilters, searchTerm],
    queryFn: () => fetchViewDetails(viewId, appliedFilters, searchTerm),
    enabled: !!viewId, // Only run the query if viewId is provided
    placeholderData: (previousData) => previousData,
  });
};
