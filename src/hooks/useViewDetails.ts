import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { View } from "@/types/store";

const fetchViewDetails = async (viewId: string): Promise<View> => {
  const response = await api.get(`/views/${viewId}`);
  return response.data;
};

export const useViewDetails = (viewId: string) => {
  return useQuery<View, Error>({ 
    queryKey: ["viewDetails", viewId], 
    queryFn: () => fetchViewDetails(viewId),
    enabled: !!viewId, // Only run the query if viewId is provided
  });
};
