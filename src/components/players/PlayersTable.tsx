import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Search, Filter, Download, Star, Plus, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlayerFilters } from "@/components/players/PlayerFilters";
import { usePlayerStore } from "@/store/usePlayerStore";
import { Player } from "@/types/store";
import { PlayersTableProps } from "@/types/components/players";

export const mockPlayers: Player[] = [
  {
    id: "1",
    name: "Bruno Silva",
    position: "CM",
    age: 22,
    club: "Sporting CP",
    overall: 78,
    potential: 86,
    value: "€15M",
    moneyballScore: 8.4,
    attributes: { pace: 80, shooting: 75, passing: 82, defending: 60, physical: 70, technical: 85, mental: 78 },
  },
  {
    id: "2", 
    name: "João Santos",
    position: "RW",
    age: 20,
    club: "FC Porto",
    overall: 74,
    potential: 89,
    value: "€12M",
    moneyballScore: 9.1,
    attributes: { pace: 92, shooting: 80, passing: 70, defending: 40, physical: 65, technical: 88, mental: 75 },
  },
  {
    id: "3",
    name: "Pedro Costa", 
    position: "CB",
    age: 24,
    club: "Benfica",
    overall: 80,
    potential: 83,
    value: "€18M",
    moneyballScore: 7.2,
    attributes: { pace: 70, shooting: 50, passing: 65, defending: 85, physical: 88, technical: 70, mental: 80 },
  },
];

export function PlayersTable({ players }: PlayersTableProps) {
  const { 
    searchTerm, 
    setSearchTerm, 
    hidePlayer,
    getFilteredPlayers,
    setFilters,
  } = usePlayerStore();
  
  const [showFilters, setShowFilters] = useState(false);

  const filteredPlayers = getFilteredPlayers();

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return "text-success";
    if (score >= 7.0) return "text-warning";
    return "text-muted-foreground";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Filters Sidebar */}
      {showFilters && (
        <div className="lg:col-span-1">
          <PlayerFilters onFiltersChange={setFilters} />
        </div>
      )}

      {/* Main Content */}
      <div className={cn("lg:col-span-3", !showFilters && "lg:col-span-4")}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Análise de Jogadores
                <Badge variant="secondary" className="ml-2">
                  {filteredPlayers.length} jogadores
                </Badge>
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className={showFilters ? "bg-primary text-primary-foreground" : ""}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Jogador
                </Button>
              </div>
            </div>
            
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Procurar jogadores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Jogador</TableHead>
                  <TableHead>Posição</TableHead>
                  <TableHead>Idade</TableHead>
                  <TableHead>Clube</TableHead>
                  <TableHead>Geral</TableHead>
                  <TableHead>Potencial</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Pontuação Moneyball</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPlayers.map((player) => (
                  <TableRow key={player.id} className="cursor-pointer">
                    <TableCell>
                      <div className="font-medium">{player.name}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-xs">
                        {player.position}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{player.age}</TableCell>
                    <TableCell className="text-muted-foreground">{player.club}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={player.overall} className="w-12 h-2" />
                        <span className="text-sm font-medium">{player.overall}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={player.potential} className="w-12 h-2" />
                        <span className="text-sm font-medium">{player.potential}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{player.value}</TableCell>
                    <TableCell>
                      <span className={cn("text-lg font-bold", getScoreColor(player.moneyballScore))}>
                        {player.moneyballScore}
                      </span>
                    </TableCell>
                    <TableCell>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <EyeOff className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Esta ação irá ocultar o jogador desta lista. Você pode restaurar jogadores ocultos nas configurações.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => hidePlayer(player.id)}>Ocultar Jogador</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
