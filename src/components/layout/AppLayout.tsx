import { NavLink, useNavigate } from "react-router-dom";
import { BarChart3, Users, Upload, Settings, Target, LogOut, Sun, Moon, BrainCircuit } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import { useThemeStore } from "@/store/themeStore";
import { T, useTranslate } from "@tolgee/react";
import { LanguageSelector } from "./LanguageSelector";

interface AppLayoutProps {
  children: React.ReactNode;
}

function AppSidebar() {
  const { t } = useTranslate()

  const navigation = [
    { title: t("dashboard-title"), url: "/", icon: BarChart3 },
    { title: t("analysis-title"), url: "/analysis", icon: Target },
    { title: t("insights-title"), url: "/insights", icon: BrainCircuit },
    { title: t("upload-title"), url: "/upload", icon: Upload },
    // { title: "settings_title", url: "/settings", icon: Settings },
  ];

  return (
    <Sidebar>
      <div className="flex h-16 items-center px-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={logo}
              alt="FM Scout Logo"
              className="object-contain"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">FM Scout</h1>
            <p className="text-xs text-muted-foreground">Moneyball</p>
          </div>
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("navigation-label")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 p-2 rounded-lg transition-colors w-full",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        )
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      <span><T keyName={item.title} defaultValue={item.title.replace(/_/g, ' ')} /></span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export function AppLayout({ children }: AppLayoutProps) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeStore();
  const { t } = useTranslate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('firebase_id_token');
      navigate('/login');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />

        <div className="flex-1 flex flex-col">
          <header className="h-16 bg-card border-b border-border px-6 flex items-center">
            <SidebarTrigger className="mr-4" />

            <div className="flex-1" />

            <div className="flex items-center gap-4">
              <LanguageSelector />
              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
              <Button variant="destructive" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                {t("logout-button")}
              </Button>
              <div className="w-8 h-8 rounded-full bg-gradient-primary" />
            </div>
          </header>

          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}