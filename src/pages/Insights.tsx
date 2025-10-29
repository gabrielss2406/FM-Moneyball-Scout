import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalysisStore } from "@/store/analysisStore";
import { useTranslate } from "@tolgee/react";
import { useInsights } from "@/hooks/useInsights";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const BoldText = ({ text }: { text: string }) => {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        return part;
      })}
    </>
  );
};

export const Insights = () => {
  const analysisData = useAnalysisStore((state) => state.analysisData);
  const setAnalysisData = useAnalysisStore((state) => state.setAnalysisData);
  const { t } = useTranslate();
  const { data: insights, isLoading, isError } = useInsights();
  const [selectedInsightId, setSelectedInsightId] = useState<string>("");

  const handleLoadInsight = () => {
    const selectedInsight = insights?.find(insight => insight._id === selectedInsightId);
    if (selectedInsight) {
      setAnalysisData(selectedInsight.insights_data.output);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-foreground">{t("insights-page-title")}</h1>
          
          {/* Selector de Insights */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 w-full space-y-2">
                  <Label htmlFor="insight-select">
                    {t("insights-select-label")}
                  </Label>
                  {isLoading ? (
                    <p className="text-sm text-muted-foreground">{t("insights-loading")}</p>
                  ) : isError ? (
                    <p className="text-sm text-destructive">{t("insights-error-loading")}</p>
                  ) : insights && insights.length > 0 ? (
                    <select
                      id="insight-select"
                      value={selectedInsightId}
                      onChange={(e) => setSelectedInsightId(e.target.value)}
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">{t("insights-select-placeholder")}</option>
                      {insights.map((insight) => (
                        <option key={insight._id} value={insight._id}>
                          {insight.view_name} - {formatDate(insight.created_at)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="text-sm text-muted-foreground">{t("insights-no-history")}</p>
                  )}
                </div>
                <div className="sm:self-end">
                  <Button 
                    onClick={handleLoadInsight} 
                    disabled={!selectedInsightId || isLoading}
                    className="w-full sm:w-auto"
                  >
                    {t("insights-load-button")}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Conteúdo do Insight */}
        {analysisData ? (
          <div>
            <h2 className="text-2xl font-bold mb-4">{t("insights-summary")}</h2>
            <p><BoldText text={analysisData.summary} /></p>

            <h2 className="text-2xl font-bold mt-6 mb-4">{t("insights-recommended-players")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {analysisData.top_3_recommended.map((player, index) => (
                <div key={index} className="border border-green-300 dark:border-green-700 rounded-lg p-4">
                  <h3 className="font-bold">{player.name} - {player.club}</h3>
                  <p className="text-sm text-muted-foreground"><BoldText text={player.reason} /></p>
                  <div className="mt-2">
                    <h4 className="font-bold">{t("insights-positive-points")}</h4>
                    <ul className="list-disc list-inside text-sm text-green-700 dark:text-green-300">
                      {player.positive_points.map((point, i) => <li key={i}><BoldText text={point} /></li>)}
                    </ul>
                  </div>
                  <div className="mt-2">
                    <h4 className="font-bold">{t("insights-negative-points")}</h4>
                    <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-300">
                      {player.negative_points.map((point, i) => <li key={i}><BoldText text={point} /></li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold mt-6 mb-4">{t("insights-players-to-avoid")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {analysisData.top_3_avoid.map((player, index) => (
                <div key={index} className="border border-red-300 dark:border-red-700 rounded-lg p-4">
                  <h3 className="font-bold">{player.name} - {player.club}</h3>
                  <p className="text-sm text-muted-foreground"><BoldText text={player.reason} /></p>
                  <div className="mt-2">
                    <h4 className="font-semibold">{t("insights-positive-points")}</h4>
                    <ul className="list-disc list-inside text-sm text-green-700 dark:text-green-300">
                      {player.positive_points.map((point, i) => <li key={i}><BoldText text={point} /></li>)}
                    </ul>
                  </div>
                  <div className="mt-2">
                    <h4 className="font-semibold">{t("insights-negative-points")}</h4>
                    <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-300">
                      {player.negative_points.map((point, i) => <li key={i}><BoldText text={point} /></li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>{t("insights-no-analysis")}</p>
        )}
      </div>
    </AppLayout>
  );
};

export default Insights;
