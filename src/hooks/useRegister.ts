import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from '@tolgee/react';
import api from '@/lib/api'; // Import the default api instance
import { RegisterData } from '@/types/components/auth';

export const useRegister = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslate();

  return useMutation({
    mutationFn: (data: RegisterData) => api.post('/auth/register', data),
    onSuccess: () => {
      navigate('/');
      toast({
        title: t('register-success-title'),
        description: t('register-success-description'),
      });
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || t('register-error-generic');
      toast({
        title: t('register-error-title'),
        description: errorMessage,
        variant: 'destructive',
      });
    },
  });
};
