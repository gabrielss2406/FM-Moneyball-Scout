import { useMutation } from '@tanstack/react-query';
import api from '@/lib/api';

interface UploadVariables {
  file: File;
  onUploadProgress: (progress: number) => void;
}

export const useUploadPlayerFile = () => {
  return useMutation({
    mutationFn: async ({ file, onUploadProgress }: UploadVariables) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          onUploadProgress(percentCompleted);
        },
      });

      return response.data;
    },
  });
};
