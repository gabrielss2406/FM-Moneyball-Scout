import { useState, useEffect, useMemo } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlayerFilters } from "@/components/players/PlayerFilters";
import { PlayersTable } from "@/components/players/PlayersTable";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Filter, ChevronsUpDown } from "lucide-react";
import { useViews } from "@/hooks/useViews";
import { useViewDetails } from "@/hooks/useViewDetails";
import { ColumnDef } from "@/types/components/players";
import { usePlayerStore } from "@/store/playerStore";
import { cn } from "@/lib/utils";

const Analysis = () => {
  const { data: views, isLoading, isError, error } = useViews();
  const [selectedViewId, setSelectedViewId] = useState<string | undefined>(undefined);
  const { data: viewDetails, isLoading: isLoadingViewDetails, isError: isErrorViewDetails, error: errorViewDetails } = useViewDetails(selectedViewId || "");
  const [showTable, setShowTable] = useState(false);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({});
  const [orderedColumns, setOrderedColumns] = useState<ColumnDef<any>[]>([]);
  const [hiddenPlayerIds, setHiddenPlayerIds] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'ascending' | 'descending' } | null>(null);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const { appliedFilters } = usePlayerStore();

  // Memoize player data with added unique IDs
  const playersWithId = useMemo(() => {
    if (!viewDetails || !viewDetails.view.player_data) {
      return [];
    }
    return viewDetails.view.player_data.map((player: any, index: number) => ({
      ...player,
      id: String(index),
    }));
  }, [viewDetails]);

  const filteredPlayers = useMemo(() => {
    return playersWithId.filter(player => {
      const { min_age, max_age, min_salary, max_salary, min_games_avg, max_games_avg, contract_end_before, contract_end_after, min_avg_rating, max_avg_rating, min_height, max_height } = appliedFilters;

      if (player.age < min_age || player.age > max_age) return false;
      if (player.wage < min_salary || player.wage > max_salary) return false;
      
      const games_avg = typeof player.games_avg === 'object' ? player.games_avg.total : player.games_avg;
      if (games_avg < min_games_avg || games_avg > max_games_avg) return false;

      if (player.rating < min_avg_rating || player.rating > max_avg_rating) return false;
      if (player.height < min_height || player.height > max_height) return false;

      if (contract_end_after && new Date(player.contract_until) < new Date(contract_end_after)) return false;
      if (contract_end_before && new Date(player.contract_until) > new Date(contract_end_before)) return false;

      return true;
    });
  }, [playersWithId, appliedFilters]);

  // Memoize sorted players
  const sortedPlayers = useMemo(() => {
    const sortableItems = [...filteredPlayers];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredPlayers, sortConfig]);

  // Helper function to generate columns dynamically
  const generateColumns = (data: Record<string, unknown>[]) => {
    if (!data || data.length === 0) return [];

    const firstItem = data[0];
    const columns: ColumnDef<Record<string, unknown>>[] = Object.keys(firstItem).map((key) => {
      const isNumeric = typeof firstItem[key] === 'number';
      return {
        id: key,
        header: key.charAt(0).toUpperCase() + key.slice(1),
        accessorKey: key,
        isNumeric,
      };
    });

    return columns;
  };

  const columns = useMemo(() => {
    return generateColumns(playersWithId || []);
  }, [playersWithId]);

  useEffect(() => {
    if (!selectedViewId) return;

    const savedColumnVisibility = localStorage.getItem(`columnVisibility_${selectedViewId}`);
    if (savedColumnVisibility) {
      setColumnVisibility(JSON.parse(savedColumnVisibility));
    } else {
      setColumnVisibility(
        columns.reduce((acc, column) => ({ ...acc, [column.id]: true }), {})
      );
    }

    const savedOrderedColumns = localStorage.getItem(`orderedColumns_${selectedViewId}`);
    if (savedOrderedColumns) {
      setOrderedColumns(JSON.parse(savedOrderedColumns));
    } else {
      setOrderedColumns(columns);
    }
  }, [selectedViewId, columns]);

  const handleMoveColumn = (columnId: string, direction: "left" | "right") => {
    setOrderedColumns(prevColumns => {
      const newColumns = [...prevColumns];
      const index = newColumns.findIndex(col => col.id === columnId);
      if (index === -1) return prevColumns;

      if (direction === "left" && index > 0) {
        [newColumns[index - 1], newColumns[index]] = [newColumns[index], newColumns[index - 1]];
      } else if (direction === "right" && index < newColumns.length - 1) {
        [newColumns[index + 1], newColumns[index]] = [newColumns[index], newColumns[index + 1]];
      }
      return newColumns;
    });
  };

  const onHidePlayer = (playerId: string) => {
    setHiddenPlayerIds(prev => {
      const newSet = new Set(prev);
      newSet.add(playerId);
      return newSet;
    });
  };

  const resetColumns = () => {
    setOrderedColumns(columns);
    setColumnVisibility(
      columns.reduce((acc, column) => ({ ...acc, [column.id]: true }), {})
    );
    setHiddenPlayerIds(new Set());
    setSortConfig(null);
  };

  const handleSaveFormat = () => {
    if (selectedViewId) {
      localStorage.setItem(`columnVisibility_${selectedViewId}`, JSON.stringify(columnVisibility));
      localStorage.setItem(`orderedColumns_${selectedViewId}`, JSON.stringify(orderedColumns));
    }
  };

  const handleViewSelection = () => {
    if (viewDetails) {
      setShowTable(true);
    }
  };

  const requestSort = (key: string) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Análise de Jogadores
            </h1>
            <p className="text-muted-foreground">
              Mergulhe nos dados dos jogadores com filtros avançados.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isLoading && <p>Carregando views...</p>}
            {isError && <p className="text-red-500">Erro ao carregar views: {error?.message}</p>}
            <Select onValueChange={setSelectedViewId} value={selectedViewId} disabled={isLoading || isError}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Selecionar View" />
              </SelectTrigger>
              <SelectContent>
                {views?.map((view) => (
                  <SelectItem key={view.id} value={view.id}>
                    {view.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleViewSelection} disabled={!selectedViewId || isLoading || isError || isLoadingViewDetails || isErrorViewDetails}>
              OK
            </Button>
          </div>
        </div>

        {playersWithId.length > 0 && (
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsFiltersOpen(!isFiltersOpen)}>
              <Filter className="h-4 w-4 mr-2" />
              <span>{isFiltersOpen ? "Ocultar" : "Mostrar"} Filtros</span>
              <ChevronsUpDown className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}

        <div className={cn("grid gap-6", isFiltersOpen ? "grid-cols-4" : "grid-cols-1")}>
          <div className={cn("col-span-3", !isFiltersOpen && "col-span-1")}>
            {showTable && viewDetails && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Tabela de Jogadores:</h2>
                <PlayersTable
                  columns={columns}
                  data={sortedPlayers.filter((player) => !hiddenPlayerIds.has(player.id))}
                  columnVisibility={columnVisibility}
                  setColumnVisibility={setColumnVisibility}
                  orderedColumns={orderedColumns}
                  setOrderedColumns={setOrderedColumns}
                  handleMoveColumn={handleMoveColumn}
                  onResetColumns={resetColumns}
                  onSaveFormat={handleSaveFormat}
                  onHidePlayer={onHidePlayer}
                  requestSort={requestSort}
                  sortConfig={sortConfig}
                />
              </div>
            )}
          </div>
          <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen} className="col-span-1">
            <CollapsibleContent>
              <PlayerFilters />
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </AppLayout>
  );
};

export default Analysis;