import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useAnalyzeWithAI } from "@/hooks/useAnalyzeWithAI";
import { usePlayerStore } from "@/store/playerStore";
import { BrainCircuit } from "lucide-react";

interface AnalyzeWithAIButtonProps<TData> {
  filteredData: TData[];
}

export function AnalyzeWithAIButton<TData>({ filteredData }: AnalyzeWithAIButtonProps<TData>) {
  const { toast } = useToast();
  const { remainingAttempts, decrementAttempts } = usePlayerStore();
  const { analyze, isLoading: isAnalyzing } = useAnalyzeWithAI();

  const handleAnalyzeClick = async () => {
    if (remainingAttempts <= 0) {
      toast({
        title: "Tentativas Esgotadas",
        description: "Você não tem mais tentativas de análise com IA.",
        variant: "destructive",
      });
      return;
    }
    await analyze(filteredData);
    decrementAttempts();
    toast({
      title: "Análise com IA Concluída",
      description: "A análise dos jogadores foi concluída com sucesso.",
    });
  };

  if (filteredData.length === 0 || filteredData.length > 10) {
    return null;
  }

  return (
    <Button onClick={handleAnalyzeClick} disabled={isAnalyzing || remainingAttempts <= 0} size="sm">
      <BrainCircuit className="h-4 w-4 mr-2" />
      {isAnalyzing ? 'Analisando...' : `Analisar com IA - ${remainingAttempts}/${3}`}
    </Button>
  );
}
