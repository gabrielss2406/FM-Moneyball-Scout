import { useState } from 'react';
import { PageLoader } from '@/components/layout/PageLoader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { useInsights, Insight, PlayerRecommendation } from '@/hooks/useInsights';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { AppLayout } from "@/components/layout/AppLayout";

export default function Insights() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: insights, isLoading: insightsLoading, error } = useInsights();
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);

  if (authLoading || insightsLoading) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-full text-xl text-red-500">
        You must be logged in to view this page.
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8 text-red-500">
        Error loading insights: {error.message}
      </div>
    );
  }

  const handleInsightChange = (insightId: string) => {
    const insight = insights?.find((i) => i._id === insightId) || null;
    setSelectedInsight(insight);
  };

  return (
    <AppLayout>
      <div className="container mx-auto py-8">
        <Card>
          <CardHeader>
            <CardTitle>Your AI Insights</CardTitle>
          </CardHeader>
          <CardContent>
            {insights && insights.length > 0 ? (
              <div className="space-y-4">
                <Select onValueChange={handleInsightChange}>
                  <SelectTrigger className="w-[300px]">
                    <SelectValue placeholder="Select an insight" />
                  </SelectTrigger>
                  <SelectContent>
                    {insights.map((insight) => (
                      <SelectItem key={insight._id} value={insight._id}>
                        {format(
                          new Date(insight.created_at),
                          'dd/MM/yyyy HH:mm',
                          { locale: ptBR }
                        )}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedInsight && (
                  <div className="mt-6 space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Summary</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p>{selectedInsight.insights_data.output.summary}</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Top 3 Recommended Players</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedInsight.insights_data.output.top_3_recommended.map(
                          (player: PlayerRecommendation, index: number) => (
                            <div key={index} className="mb-4">
                              <h3 className="text-lg font-semibold">
                                {player.name} ({player.club})
                              </h3>
                              <p className="font-medium">Reason:</p>
                              <p>{player.reason}</p>
                              <p className="font-medium mt-2">
                                Positive Points:
                              </p>
                              <ul className="list-disc pl-5">
                                {player.positive_points.map((point, i) => (
                                  <li key={i}>{point}</li>
                                ))}
                              </ul>
                              <p className="font-medium mt-2">
                                Negative Points:
                              </p>
                              <ul className="list-disc pl-5">
                                {player.negative_points.map((point, i) => (
                                  <li key={i}>{point}</li>
                                ))}
                              </ul>
                            </div>
                          )
                        )}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Top 3 Players to Avoid</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedInsight.insights_data.output.top_3_avoid.map(
                          (player: PlayerRecommendation, index: number) => (
                            <div key={index} className="mb-4">
                              <h3 className="text-lg font-semibold">
                                {player.name} ({player.club})
                              </h3>
                              <p className="font-medium">Reason:</p>
                              <p>{player.reason}</p>
                              <p className="font-medium mt-2">
                                Positive Points:
                              </p>
                              <ul className="list-disc pl-5">
                                {player.positive_points.map((point, i) => (
                                  <li key={i}>{point}</li>
                                ))}
                              </ul>
                              <p className="font-medium mt-2">
                                Negative Points:
                              </p>
                              <ul className="list-disc pl-5">
                                {player.negative_points.map((point, i) => (
                                  <li key={i}>{point}</li>
                                ))}
                              </ul>
                            </div>
                          )
                        )}
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            ) : (
              <p>No insights available. Run an analysis to generate some!</p>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
