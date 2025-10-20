import { AppLayout } from "@/components/layout/AppLayout";
import { PlayersTable } from "@/components/players/PlayersTable";
import { PlayerFilters } from "@/components/players/PlayerFilters";
import { Button } from "@/components/ui/button";
import { Download, Filter } from "lucide-react";
import { usePlayers } from "@/hooks/usePlayers";
import { usePlayerStore } from "@/store/playerStore";
import { useEffect, useState } from "react";
import { columns as defaultColumns } from "@/components/players/columns";

const Players = () => {
  const { data: players, isLoading, isError } = usePlayers();
  const { setFilters, filtersInitialized, setFiltersInitialized, applyFilters } = usePlayerStore();

  const [columns, setColumns] = useState(defaultColumns);
  const [orderedColumns, setOrderedColumns] = useState(defaultColumns);
  const [columnVisibility, setColumnVisibility] = useState(
    defaultColumns.reduce((acc, col) => ({ ...acc, [col.id]: true }), {})
  );
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'ascending' | 'descending' } | null>(null);

  useEffect(() => {
    if (players && players.length > 0 && !filtersInitialized) {
      const ages = players.map(p => p.age).filter(a => a) as number[];
      const salaries = players.map(p => p.wage).filter(s => s) as number[];
      const gamesAvgs = players.map(p => p.games_avg).filter(g => g) as number[];
      const ratings = players.map(p => p.rating).filter(r => r) as number[];
      const heights = players.map(p => p.height).filter(h => h) as number[];

      const initialFilters = {
        min_age: Math.min(...ages),
        max_age: Math.max(...ages),
        min_salary: Math.min(...salaries),
        max_salary: Math.max(...salaries),
        min_games_avg: Math.min(...gamesAvgs),
        max_games_avg: Math.max(...gamesAvgs),
        min_avg_rating: Math.min(...ratings),
        max_avg_rating: Math.max(...ratings),
        min_height: Math.min(...heights),
        max_height: Math.max(...heights),
      };

      setFilters(initialFilters);
      applyFilters();
      setFiltersInitialized(true);
    }
  }, [players, filtersInitialized, setFilters, setFiltersInitialized, applyFilters]);

  const handleHidePlayer = (id: string) => {
    console.log("Hiding player", id);
  };

  const requestSort = (key: string) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const handleMoveColumn = (columnId: string, direction: "left" | "right") => {
    const currentIndex = orderedColumns.findIndex(c => c.id === columnId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= orderedColumns.length) return;

    const newColumns = [...orderedColumns];
    const [movedColumn] = newColumns.splice(currentIndex, 1);
    newColumns.splice(newIndex, 0, movedColumn);
    setOrderedColumns(newColumns);
  };

  const onResetColumns = () => {
    setOrderedColumns(defaultColumns);
    setColumnVisibility(defaultColumns.reduce((acc, col) => ({ ...acc, [col.id]: true }), {}));
  };

  const onSaveFormat = () => {
    console.log("Saving format");
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gerenciamento de Jogadores</h1>
            <p className="text-muted-foreground">
              Analise e observe jogadores com filtros avançados e ferramentas de comparação.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button className="bg-gradient-primary">
              <Download className="h-4 w-4 mr-2" />
              Exportar Seleção
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <PlayerFilters />
          </div>
          <div className="lg:col-span-3 space-y-4">
            <div className="flex justify-end">
              <Button onClick={applyFilters}>
                <Filter className="h-4 w-4 mr-2" />
                Aplicar Filtros
              </Button>
            </div>
            {isLoading && <p>Carregando jogadores...</p>}
            {isError && <p>Erro ao carregar jogadores.</p>}
            {players && (
              <PlayersTable
                columns={columns}
                data={players}
                columnVisibility={columnVisibility}
                setColumnVisibility={setColumnVisibility}
                orderedColumns={orderedColumns}
                setOrderedColumns={setOrderedColumns}
                handleMoveColumn={handleMoveColumn}
                onResetColumns={onResetColumns}
                onSaveFormat={onSaveFormat}
                onHidePlayer={handleHidePlayer}
                requestSort={requestSort}
                sortConfig={sortConfig}
              />
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Players;