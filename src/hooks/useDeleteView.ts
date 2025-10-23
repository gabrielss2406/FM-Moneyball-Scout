import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const deleteView = async (viewId: string): Promise<void> => {
  await api.delete(`/views/${viewId}`);
};

export const useDeleteView = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteView,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['views'] });
      toast({
        title: 'Success',
        description: 'View deleted successfully.',
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to delete view.',
        variant: 'destructive',
      });
    },
  });
};
