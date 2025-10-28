import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useAnalyzeWithAI } from "@/hooks/useAnalyzeWithAI";
import { useUsageInsights } from "@/hooks/useUsageInsights";
import { Spinner } from "@/components/ui/spinner";
import { BrainCircuit, Lock } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { Input } from "../ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

interface AnalyzeWithAIButtonProps<TData> {
  viewId?: string;
  players: TData[];
  isSelectionMode: boolean;
}

export function AnalyzeWithAIButton<TData>({ viewId, players, isSelectionMode }: AnalyzeWithAIButtonProps<TData>) {
  const { toast } = useToast();
  const { data: usage, isLoading: isUsageLoading } = useUsageInsights();
  const remainingAttempts = usage?.remaining_uses ?? 0;
  const limitAttempts = usage?.daily_limit ?? 0;
  const { analyze, isLoading: isAnalyzing } = useAnalyzeWithAI();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [observations, setObservations] = useState("");

  const isDisabled = isAnalyzing || isUsageLoading || remainingAttempts <= 0 || players.length > 10 || players.length < 2 || (isSelectionMode && players.length === 0);
  const showLockIcon = players.length > 10 || players.length < 2 || (isSelectionMode && players.length === 0) || (!isUsageLoading && remainingAttempts <= 0);

  const handleAnalyzeClick = async () => {
    if (isUsageLoading) return;
    if (remainingAttempts <= 0) {
      toast({
        title: "Tentativas Esgotadas",
        description: "Você não tem mais tentativas de análise com IA.",
        variant: "destructive",
      });
      return;
    }
    if (players.length < 2) {
      toast({
        title: "Número Mínimo de Jogadores",
        description: "Selecione pelo menos 2 jogadores para analisar.",
        variant: "destructive",
      });
      return;
    }
    if (players.length > 10) {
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
    await analyze({ players: players, viewId, observations });
    toast({
      title: "Análise concluída!",
      description: "Os resultados estão disponíveis na tela de Insights.",
    });
    setIsDialogOpen(false);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {isDisabled ? (
            <span className="inline-flex"> {/* Wrapper for disabled button to show tooltip */}
              <Button onClick={handleAnalyzeClick} disabled={isDisabled} size="sm">
                {isUsageLoading ? (
                  <Spinner className="h-4 w-4 mr-2" />
                ) : showLockIcon ? (
                  <Lock className="h-4 w-4 mr-2" />
                ) : (
                  <BrainCircuit className="h-4 w-4 mr-2" />
                )}
                {isAnalyzing ? 'Analisando...' : isUsageLoading ? 'Carregando...' : `Analisar com IA - ${remainingAttempts}/${limitAttempts}`}
              </Button>
            </span>
          ) : (
            <Button onClick={handleAnalyzeClick} disabled={isDisabled} size="sm">
              {isUsageLoading ? (
                <Spinner className="h-4 w-4 mr-2" />
                ) : showLockIcon ? (
                  <Lock className="h-4 w-4 mr-2" />
                ) : (
                  <BrainCircuit className="h-4 w-4 mr-2" />
                )}
              {isAnalyzing ? 'Analisando...' : isUsageLoading ? 'Carregando...' : `Analisar com IA - ${remainingAttempts}/${limitAttempts}`}
            </Button>
          )}
        </TooltipTrigger>
        {players.length < 2 && (
          <TooltipContent>
            <p>Selecione pelo menos 2 jogadores para analisar.</p>
          </TooltipContent>
        )}
        {players.length > 10 && (
          <TooltipContent>
            <p>A análise com IA está disponível apenas para até 10 jogadores.</p>
          </TooltipContent>
        )}
      </Tooltip>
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
            <AlertDialogCancel disabled={isAnalyzing}>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmAnalysis} disabled={isAnalyzing}>
              {isAnalyzing && <Spinner className="h-4 w-4 mr-2" />}
              Analisar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  );
}
