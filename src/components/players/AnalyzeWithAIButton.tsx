import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useAnalyzeWithAI } from "@/hooks/useAnalyzeWithAI";
import { usePlayerStore } from "@/store/playerStore";
import { BrainCircuit, Lock } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

interface AnalyzeWithAIButtonProps<TData> {
  viewId?: string;
  filteredData: TData[];
}

export function AnalyzeWithAIButton<TData>({ viewId, filteredData }: AnalyzeWithAIButtonProps<TData>) {
  const { toast } = useToast();
  const { remainingAttempts, decrementAttempts } = usePlayerStore();
  const { analyze, isLoading: isAnalyzing } = useAnalyzeWithAI();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [observations, setObservations] = useState("");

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
    setIsDialogOpen(true);
  };

  const handleConfirmAnalysis = async () => {
    await analyze(filteredData, viewId, observations);
    decrementAttempts();
    toast({
      title: "Análise concluída!",
      description: "Os resultados estão disponíveis na tela de Insights.",
    });
    setIsDialogOpen(false);
  };

  return (
    <>
      <Button onClick={handleAnalyzeClick} disabled={isDisabled} size="sm">
        {showLockIcon ? <Lock className="h-4 w-4 mr-2" /> : <BrainCircuit className="h-4 w-4 mr-2" />}
        {isAnalyzing ? 'Analisando...' : `Analisar com IA - ${remainingAttempts}/${3}`}
      </Button>
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Adicionar Informação</AlertDialogTitle>
            <AlertDialogDescription>
              Adicione informações extras para a análise (opcional).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input
            placeholder="Ex: Focar em jogadores com bom potencial de crescimento."
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
          />
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmAnalysis}>Analisar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
