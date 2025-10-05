import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, Search } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
            <Search className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Página Não Encontrada</CardTitle>
          <p className="text-muted-foreground">
            A página que você está procurando não existe ou foi movida.
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <Button asChild className="w-full">
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Ir para o Painel
            </Link>
          </Button>
          
          <Button variant="outline" asChild className="w-full">
            <Link to="/players">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Procurar Jogadores
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;
