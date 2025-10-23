import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface View {
  id: string;
  name: string;
  lastUpdated: string;
  playersCount: number;
  status: string;
}

const editView = async (view: View): Promise<View> => {
  const { data } = await api.patch(`/views/${view.id}`, { filename: view.name });
  return data;
};

export const useEditView = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editView,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['views'] });
      toast({
        title: 'Success',
        description: 'View updated successfully.',
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to update view.',
        variant: 'destructive',
      });
    },
  });
};
