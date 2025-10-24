import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useAnalyzeWithAI } from "@/hooks/useAnalyzeWithAI";
import { usePlayerStore } from "@/store/playerStore";
import { BrainCircuit, Lock } from "lucide-react";

interface AnalyzeWithAIButtonProps<TData> {
  filteredData: TData[];
}

export function AnalyzeWithAIButton<TData>({ filteredData }: AnalyzeWithAIButtonProps<TData>) {
  const { toast } = useToast();
  const { remainingAttempts, decrementAttempts } = usePlayerStore();
  const { analyze, isLoading: isAnalyzing } = useAnalyzeWithAI();

  const isDisabled = isAnalyzing || remainingAttempts <= 0 || filteredData.length > 10;
  const showLockIcon = filteredData.length > 10 || remainingAttempts <= 0;

  const handleAnalyzeClick = async () => {
    if (remainingAttempts <= 0) {
      toast({
        title: "Tentativas Esgotadas",
        description: "Você não tem mais tentativas de análise com IA.",
        variant: "destructive",
      });
      return;
    }
    if (filteredData.length > 10) {
      toast({
        title: "Limite de Jogadores Excedido",
        description: "A análise com IA está disponível apenas para até 10 jogadores.",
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

  return (
    <Button onClick={handleAnalyzeClick} disabled={isDisabled} size="sm">
      {showLockIcon ? <Lock className="h-4 w-4 mr-2" /> : <BrainCircuit className="h-4 w-4 mr-2" />}
      {isAnalyzing ? 'Analisando...' : `Analisar com IA - ${remainingAttempts}/${3}`}
    </Button>
  );
}
