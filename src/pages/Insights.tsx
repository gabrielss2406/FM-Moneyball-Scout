import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalysisStore } from "@/store/analysisStore";
import { useTranslate } from "@tolgee/react";
import { useInsights } from "@/hooks/useInsights";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock } from "lucide-react";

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
    // Garante que a string seja interpretada como UTC adicionando 'Z' se necessário
    const utcDate = dateString.endsWith('Z') ? dateString : dateString + 'Z';
    const date = new Date(utcDate);
    return date.toLocaleString(undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getSelectedInsightDisplay = () => {
    if (!selectedInsightId) return null;
    const insight = insights?.find(i => i._id === selectedInsightId);
    if (!insight) return null;
    const viewName = insight.view_name || 'Insight';
    return `${viewName} - ${formatDate(insight.created_at)}`;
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
                    <Select value={selectedInsightId} onValueChange={setSelectedInsightId}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder={t("insights-select-placeholder")}>
                          {getSelectedInsightDisplay()}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {insights.map((insight) => (
                          <SelectItem key={insight._id} value={insight._id}>
                            <div className="flex items-start gap-3 py-1">
                              <Calendar className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                              <div className="flex flex-col gap-0.5 min-w-0">
                                <span className="font-medium truncate">{insight.view_name || 'Insight'}</span>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {formatDate(insight.created_at)}
                                </span>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
