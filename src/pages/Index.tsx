import { AppLayout } from "@/components/layout/AppLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { PlayersTable } from "@/components/players/PlayersTable";
import { PlayerRadarChart } from "@/components/players/PlayerRadarChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp, Database, Award, Upload, Zap, Bell, UploadCloud } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

interface UploadActivity {
  id: string;
  fileName: string;
  date: string;
  status: "success" | "failed";
}

const mockUploadActivities: UploadActivity[] = [
  { id: "1", fileName: "players_2023_01.html", date: "2023-10-20 10:00", status: "success" },
  { id: "2", fileName: "players_2023_02.html", date: "2023-10-20 11:30", status: "failed" },
  { id: "3", fileName: "players_2023_03.html", date: "2023-10-21 09:00", status: "success" },
  { id: "4", fileName: "players_2023_04.html", date: "2023-10-21 14:00", status: "success" },
];

const Index = () => {
  const { toast } = useToast();
  const [theme, setTheme] = useState("light"); // 'light' or 'dark'

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));
  };

  const triggerNotification = () => {
    toast({
      title: "Novos Jogadores Adicionados!",
      description: "25 novos jogadores foram adicionados à sua visão 'Wonderkids'.",
      duration: 5000,
    });
  };

  const navigate = useNavigate();

  const handleUploadClick = () => {
    navigate('/upload', { state: { openFileDialog: true } });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-hero p-8 border border-border">
          <div
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              FM Moneyball Scout
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Análise avançada de jogadores com dados do Football Manager
            </p>
            <div className="flex items-center gap-4">
              <Button className="bg-gradient-primary hover:bg-primary-hover shadow-glow" onClick={handleUploadClick}>
                <Upload className="h-4 w-4 mr-2" />
                Enviar Dados do FM
              </Button>
              <Button variant="outline">
                <Zap className="h-4 w-4 mr-2" />
                Executar Análise com IA
              </Button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-primary opacity-10 rounded-full blur-3xl" />
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UploadCloud className="h-5 w-5 text-primary" />
              Atividade Recente de Upload
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mockUploadActivities.length > 0 ? (
              <ul className="space-y-2">
                {mockUploadActivities.map(activity => (
                  <li key={activity.id} className="flex items-center justify-between text-sm">
                    <span>{activity.fileName}</span>
                    <span className={`font-medium ${activity.status === "success" ? "text-green-500" : "text-red-500"}`}>
                      {activity.status === "success" ? "Sucesso" : "Falha"}
                    </span>
                    <span className="text-muted-foreground">{activity.date}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">Nenhuma atividade de upload recente.</p>
            )}
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Notificações
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-muted-foreground">Clique no botão para simular uma notificação.</p>
            <Button onClick={triggerNotification} className="w-fit">
              Disparar Notificação de Teste
            </Button>
          </CardContent>
        </Card>

        {/* Theme Switcher */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Personalização
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-muted-foreground">Alterne entre o tema claro e escuro.</p>
            <Button onClick={toggleTheme} className="w-fit">
              Alternar Tema ({theme === "light" ? "Escuro" : "Claro"})
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Index;
