import { AppLayout } from "@/components/layout/AppLayout";
import { UploadZone } from "@/components/upload/UploadZone";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Users, Zap } from "lucide-react";
import { useViews } from "@/hooks/useViews";
import { POSITIONS } from "@/lib/constants";

const Upload = () => {
  const { data: views, isLoading, isError, error } = useViews();

  const getPositionLabel = (value: string) => {
    const position = POSITIONS.find(pos => pos.value === value);
    return position ? position.label : value;
  };

  if (isError) {
    console.error("Erro ao carregar visões:", error);
  }
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Upload e Gestão de Dados
          </h1>
          <p className="text-muted-foreground">
            Importe arquivos HTML do Football Manager e gerencie seus bancos de dados de jogadores
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <div>
            <UploadZone />
          </div>

          {/* Existing Views */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Visões Existentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading && <p>Carregando visões...</p>}
              {isError && <p className="text-destructive">Erro ao carregar visões.</p>}
              {views?.map((view) => (
                <div
                  key={view.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{view.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(
                          new Date(view.lastUpdated).getTime() - 3 * 60 * 60 * 1000
                        ).toLocaleString("pt-BR", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {view.playersCount} jogadores
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={view.status === "ativo" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {getPositionLabel(view.status)}
                    </Badge>
                    <Button size="sm" variant="outline">
                      Abrir
                    </Button>
                  </div>
                </div>
              ))}
              {!isLoading && !isError && views?.length === 0 && (
                <p className="text-muted-foreground">Nenhuma visão existente.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default Upload;
