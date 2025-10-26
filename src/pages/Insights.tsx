import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalysisStore } from "@/store/analysisStore";

export const Insights = () => {
  const analysisData = useAnalysisStore((state) => state.analysisData);

  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-foreground">Insights da Análise de IA</h1>
        {analysisData ? (
          <div>
            <h2 className="text-2xl font-bold mb-4">Resumo</h2>
            <p>{analysisData.summary}</p>

            <h2 className="text-2xl font-bold mt-6 mb-4">Jogadores Recomendados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {analysisData.top_3_recommended.map((player, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-bold">{player.name} - {player.club}</h3>
                  <p className="text-sm text-muted-foreground">{player.reason}</p>
                  <div className="mt-2">
                    <h4 className="font-semibold">Pontos Positivos:</h4>
                    <ul className="list-disc list-inside text-sm">
                      {player.positive_points.map((point, i) => <li key={i}>{point}</li>)}
                    </ul>
                  </div>
                  <div className="mt-2">
                    <h4 className="font-semibold">Pontos Negativos:</h4>
                    <ul className="list-disc list-inside text-sm">
                      {player.negative_points.map((point, i) => <li key={i}>{point}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold mt-6 mb-4">Jogadores a Evitar</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {analysisData.top_3_avoid.map((player, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-bold">{player.name} - {player.club}</h3>
                  <p className="text-sm text-muted-foreground">{player.reason}</p>
                  <div className="mt-2">
                    <h4 className="font-semibold">Pontos Positivos:</h4>
                    <ul className="list-disc list-inside text-sm">
                      {player.positive_points.map((point, i) => <li key={i}>{point}</li>)}
                    </ul>
                  </div>
                  <div className="mt-2">
                    <h4 className="font-semibold">Pontos Negativos:</h4>
                    <ul className="list-disc list-inside text-sm">
                      {player.negative_points.map((point, i) => <li key={i}>{point}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>Nenhuma análise foi gerada ainda.</p>
        )}
      </div>
    </AppLayout>
  );
};

export default Insights;
