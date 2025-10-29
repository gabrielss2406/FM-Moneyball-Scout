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
import { useTranslate } from "@tolgee/react";

interface AnalyzeWithAIButtonProps<TData> {
  viewId?: string;
  players: TData[];
  isSelectionMode: boolean;
}

export function AnalyzeWithAIButton<TData>({ viewId, players, isSelectionMode }: AnalyzeWithAIButtonProps<TData>) {
  const { t } = useTranslate();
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
        title: t("ai-attempts-exhausted"),
        description: t("ai-attempts-exhausted-desc"),
        variant: "destructive",
      });
      return;
    }
    if (players.length < 2) {
      toast({
        title: t("ai-min-players"),
        description: t("ai-min-players-desc"),
        variant: "destructive",
      });
      return;
    }
    if (players.length > 10) {
      toast({
        title: t("ai-max-players"),
        description: t("ai-max-players-desc"),
        variant: "destructive",
      });
      return;
    }
    setIsDialogOpen(true);
  };

  const handleConfirmAnalysis = async () => {
    await analyze({ players: players, viewId, observations });
    toast({
      title: t("ai-analysis-complete"),
      description: t("ai-analysis-complete-desc"),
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
                {isAnalyzing ? t("ai-analyzing") : isUsageLoading ? t("ai-loading") : `${t("ai-analyze-button")} - ${remainingAttempts}/${limitAttempts}`}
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
              {isAnalyzing ? t("ai-analyzing") : isUsageLoading ? t("ai-loading") : `${t("ai-analyze-button")} - ${remainingAttempts}/${limitAttempts}`}
            </Button>
          )}
        </TooltipTrigger>
        {players.length < 2 && (
          <TooltipContent>
            <p>{t("ai-tooltip-min")}</p>
          </TooltipContent>
        )}
        {players.length > 10 && (
          <TooltipContent>
            <p>{t("ai-tooltip-max")}</p>
          </TooltipContent>
        )}
      </Tooltip>
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("ai-add-info")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("ai-add-info-desc")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input
            placeholder={t("ai-input-placeholder")}
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
          />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isAnalyzing}>{t("players-table-cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmAnalysis} disabled={isAnalyzing}>
              {isAnalyzing && <Spinner className="h-4 w-4 mr-2" />}
              {t("ai-analyze")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  );
}
