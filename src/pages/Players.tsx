import { AppLayout } from "@/components/layout/AppLayout";
import { PlayersTable } from "@/components/players/PlayersTable";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Star, TrendingUp, Target, Filter, Download } from "lucide-react";

const Players = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Gerenciamento de Jogadores
          </h1>
          <p className="text-muted-foreground">
            Analise e observe jogadores com filtros avançados e ferramentas de comparação
          </p>

          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros Avançados
            </Button>
            <Button className="bg-gradient-primary">
              <Download className="h-4 w-4 mr-2" />
              Exportar Seleção
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatsCard
            title="Total de Jogadores"
            value="1,847"
            subtitle="No banco de dados"
            icon={Users}
            trend="up"
            trendValue="23"
          />
          <StatsCard
            title="Melhores Avaliados"
            value="156"
            subtitle="Pontuação > 8.0"
            icon={Star}
            trend="up"
            trendValue="12"
          />
          <StatsCard
            title="Jovens Talentos"
            value="342"
            subtitle="Sub-23"
            icon={TrendingUp}
            trend="up"
            trendValue="8%"
          />
          <StatsCard
            title="Alvos"
            value="28"
            subtitle="Pré-selecionados"
            icon={Target}
            trend="neutral"
          />
        </div> */}

        {/* Main Table */}
        <PlayersTable players={[]} />

        {/* Additional Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Ferramentas de Comparação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Comparar Jogadores Selecionados
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Target className="h-4 w-4 mr-2" />
                Análise de Jogadores Semelhantes
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Tendências de Valor de Mercado
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Star className="h-4 w-4 mr-2" />
                Adicionar à pré-seleção
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Gerar Relatório de Observação
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Filter className="h-4 w-4 mr-2" />
                Salvar Filtro Atual
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default Players;