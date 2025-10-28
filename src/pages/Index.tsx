import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Zap, UploadCloud } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useNavigate } from "react-router-dom";
import { useViews } from "@/hooks/useViews";
import { POSITIONS } from "@/lib/constants";
import { useTranslate } from "@tolgee/react";

const Index = () => {
  const { data: views, isLoading } = useViews();
  const navigate = useNavigate();
  const { t } = useTranslate();

  const colors = [
    "text-red-500",
    "text-orange-500",
    "text-amber-500",
    "text-yellow-500",
    "text-lime-500",
    "text-green-500",
    "text-emerald-500",
    "text-teal-500",
    "text-cyan-500",
    "text-sky-500",
    "text-blue-500",
    "text-indigo-500",
    "text-violet-500",
    "text-purple-500",
    "text-fuchsia-500",
    "text-pink-500",
    "text-rose-500",
  ];

  const getStatusColor = (status: string) => {
    if (!status) return "text-gray-500";
    const firstLetter = status.charAt(0).toLowerCase();
    const charCode = firstLetter.charCodeAt(0) - 97; // 'a' char code
    const colorIndex = charCode % colors.length;
    return colors[colorIndex];
  };

  const getPositionLabel = (value: string) => {
    const position = POSITIONS.find((pos) => pos.value === value);
    if (position) {
      return t(`position-${position.value}`);
    }
    return value;
  };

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
              {t("home-hero-title")}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              {t("home-hero-subtitle")}
            </p>
            <div className="flex items-center gap-4">
              <Button className="bg-gradient-primary hover:bg-primary-hover shadow-glow" onClick={handleUploadClick}>
                <Upload className="h-4 w-4 mr-2" />
                {t("home-upload-button")}
              </Button>
              <Button variant="outline" onClick={() => navigate('/analysis')}>
                <Zap className="h-4 w-4 mr-2" />
                {t("home-analysis-button")}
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
              {t("home-recent-activity-title")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">{t("home-loading-activities")}</p>
            ) : views && views.length > 0 ? (
              <ul className="space-y-2">
                {views.slice(0, 4).map((view) => (
                  <li key={view.id} className="grid grid-cols-3 items-center text-sm">
                    <span>{view.name}</span>
                    <span className={`font-medium justify-self-center ${getStatusColor(view.status)}`}>
                      {getPositionLabel(view.status)}
                    </span>
                    <span className="text-muted-foreground justify-self-end">
                      {new Date(view.lastUpdated).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">{t("home-no-activities")}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Index;
