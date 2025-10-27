
import api from '@/lib/api'
import { UsageInsights } from '@/types/components/insights'
import { useQuery } from '@tanstack/react-query'

export const useUsageInsights = () => {
  return useQuery<UsageInsights>({
    queryKey: ['usageInsights'],
    queryFn: async () => {
      const response = await api.get('/usage/insights')
      return response.data
    },
  })
}
