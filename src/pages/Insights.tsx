import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalysisStore } from "@/store/analysisStore";
import { useTranslate } from "@tolgee/react";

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
  const { t } = useTranslate();

  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-foreground">{t("insights-page-title")}</h1>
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
