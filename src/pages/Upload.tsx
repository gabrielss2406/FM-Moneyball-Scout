import { AppLayout } from "@/components/layout/AppLayout";
import { UploadZone } from "@/components/upload/UploadZone";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Users, Zap } from "lucide-react";

const mockViews = [
  {
    id: "1",
    name: "Meio-campistas da Premier League",
    lastUpdated: "2024-01-15",
    playersCount: 186,
    status: "ativo"
  },
  {
    id: "2",
    name: "Jovens Promessas Sub-21",
    lastUpdated: "2024-01-14", 
    playersCount: 234,
    status: "ativo"
  },
  {
    id: "3",
    name: "Atacantes da Championship",
    lastUpdated: "2024-01-13",
    playersCount: 156,
    status: "processando"
  }
];

const Upload = () => {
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
              {mockViews.map((view) => (
                <div
                  key={view.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{view.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {view.lastUpdated}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {view.playersCount} jogadores
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={view.status === "active" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {view.status}
                    </Badge>
                    <Button size="sm" variant="outline">
                      Abrir
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Opções de Processamento de Dados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-24 flex flex-col gap-2">
                <Zap className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Processamento Automático</div>
                  <div className="text-xs text-muted-foreground">
                    Processar todos os arquivos enviados
                  </div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-24 flex flex-col gap-2">
                <Users className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Unir Visões</div>
                  <div className="text-xs text-muted-foreground">
                    Combine múltiplos bancos de dados
                  </div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-24 flex flex-col gap-2">
                <FileText className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium">Exportar Relatório</div>
                  <div className="text-xs text-muted-foreground">
                    Gerar relatório de análise
                  </div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Upload;
