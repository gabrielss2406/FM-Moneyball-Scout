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
import { parseCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import { useTranslate } from "@tolgee/react";

export const Analysis = () => {
  const { t } = useTranslate();
  const { data: views, isLoading, isError, error } = useViews();
  const [selectedViewId, setSelectedViewId] = useState<string | undefined>(undefined);
  const { data: viewDetails, isLoading: isLoadingViewDetails, isFetching: isFetchingViewDetails, isError: isErrorViewDetails, error: errorViewDetails } = useViewDetails(selectedViewId || "");
  const [showTable, setShowTable] = useState(false);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({});
  const [orderedColumns, setOrderedColumns] = useState<ColumnDef<any>[]>([]);
  const [hiddenPlayerIds, setHiddenPlayerIds] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'ascending' | 'descending' } | null>(null);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filtersInitialized, setFiltersInitialized] = useState(false);

  const { appliedFilters, setFilters, applyFilters } = usePlayerStore();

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

  const filteredPlayers = playersWithId;

  // Memoize sorted players
  const sortedPlayers = useMemo(() => {
    const sortableItems = [...filteredPlayers];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        // Custom sorting for currency columns
        if (sortConfig.key.toLowerCase() === 'estimated_value' || sortConfig.key.toLowerCase() === 'salary') {
          const isAsc = sortConfig.direction === 'ascending';
          const aNotForSale = aValue === "Não está à venda";
          const bNotForSale = bValue === "Não está à venda";

          if (aNotForSale && bNotForSale) {
            return 0;
          }
          if (aNotForSale) {
            return isAsc ? 1 : -1;
          }
          if (bNotForSale) {
            return isAsc ? -1 : 1;
          }
          
          const numA = parseCurrency(aValue);
          const numB = parseCurrency(bValue);
          return isAsc ? numA - numB : numB - numA;
        }

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
        }

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'ascending'
            ? aValue.localeCompare(bValue, 'pt-BR', { sensitivity: 'base' })
            : bValue.localeCompare(aValue, 'pt-BR', { sensitivity: 'base' });
        }
        
        // Fallback for other types
        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();

        if (aStr < bStr) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (aStr > bStr) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [filteredPlayers, sortConfig]);

  // Helper function to translate column names
  const translateColumnName = (key: string): string => {
    const translationKey = `column-${key.toLowerCase()}`;
    const translated = t(translationKey);
    // Se a tradução não existir, retorna o nome formatado (fallback)
    if (translated === translationKey) {
      return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
    }
    return translated;
  };

  // Helper function to generate columns dynamically
  const generateColumns = (data: Record<string, unknown>[]) => {
    if (!data || data.length === 0) return [];

    const firstItem = data[0];
    const columns: ColumnDef<Record<string, unknown>>[] = Object.keys(firstItem).map((key) => {
      const isNumeric = typeof firstItem[key] === 'number';
      return {
        id: key,
        header: translateColumnName(key),
        accessorKey: key,
        isNumeric,
      };
    });

    return columns;
  };

  const columns = useMemo(() => {
    return generateColumns(playersWithId || []);
  }, [playersWithId, t]);

  useEffect(() => {
    setFiltersInitialized(false);
    setHiddenPlayerIds(new Set());
  }, [selectedViewId]);

  useEffect(() => {
    if (!selectedViewId || filtersInitialized || columns.length === 0) return;

    const savedColumnVisibility = localStorage.getItem(`columnVisibility_${selectedViewId}`);
    if (savedColumnVisibility) {
      const saved = JSON.parse(savedColumnVisibility);
      // Verificar se as colunas salvas correspondem às colunas atuais
      const currentColumnIds = columns.map(col => col.id);
      const savedColumnIds = Object.keys(saved);
      const isValid = currentColumnIds.every(id => savedColumnIds.includes(id));
      
      if (isValid) {
        setColumnVisibility(saved);
      } else {
        setColumnVisibility(
          columns.reduce((acc, column) => ({ ...acc, [column.id]: true }), {})
        );
      }
    } else {
      setColumnVisibility(
        columns.reduce((acc, column) => ({ ...acc, [column.id]: true }), {})
      );
    }

    const savedOrderedColumns = localStorage.getItem(`orderedColumns_${selectedViewId}`);
    if (savedOrderedColumns) {
      const saved = JSON.parse(savedOrderedColumns);
      // Verificar se as colunas salvas correspondem às colunas atuais
      const currentColumnIds = columns.map(col => col.id);
      const savedColumnIds = saved.map((col: any) => col.id);
      const isValid = currentColumnIds.length === savedColumnIds.length && 
                     currentColumnIds.every((id: string) => savedColumnIds.includes(id));
      
      if (isValid) {
        setOrderedColumns(saved);
      } else {
        setOrderedColumns(columns);
      }
    } else {
      setOrderedColumns(columns);
    }

    const savedHiddenPlayerIds = localStorage.getItem(`hiddenPlayerIds_${selectedViewId}`);
    if (savedHiddenPlayerIds) {
      setHiddenPlayerIds(new Set(JSON.parse(savedHiddenPlayerIds)));
    } else {
      setHiddenPlayerIds(new Set());
    }

    const savedFilters = localStorage.getItem(`appliedFilters_${selectedViewId}`);
    if (savedFilters) {
      const parsedFilters = JSON.parse(savedFilters);
      setFilters(parsedFilters);
      applyFilters();
    }
    
    setFiltersInitialized(true);
  }, [selectedViewId, columns, filtersInitialized, setFilters, applyFilters]);

  // Mostrar tabela automaticamente quando os dados estiverem prontos
  useEffect(() => {
    if (viewDetails && playersWithId.length > 0 && selectedViewId) {
      setShowTable(true);
    }
  }, [viewDetails, playersWithId.length, selectedViewId]);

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
    setHiddenPlayerIds(prev => new Set([...prev, playerId]));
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
      localStorage.setItem(`hiddenPlayerIds_${selectedViewId}`, JSON.stringify(Array.from(hiddenPlayerIds)));
      localStorage.setItem(`appliedFilters_${selectedViewId}`, JSON.stringify(appliedFilters));
    }
  };

  const handleViewSelection = () => {
    if (viewDetails && playersWithId.length > 0) {
      setShowTable(true);
    }
  };

  const requestSort = (key: string) => {
    console.log("Requesting sort for key:", key);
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
              {t("analysis-page-title")}
            </h1>
            <p className="text-muted-foreground">
              {t("analysis-page-subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isLoading && <p>{t("analysis-loading-views")}</p>}
            {isError && <p className="text-red-500">{t("analysis-error-loading-views")} {error?.message}</p>}
            <Select onValueChange={setSelectedViewId} value={selectedViewId} disabled={isLoading || isError}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={t("analysis-select-view")} />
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
              {t("analysis-ok-button")}
            </Button>
          </div>
        </div>

        {playersWithId.length > 0 && (
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsFiltersOpen(!isFiltersOpen)}>
              <Filter className="h-4 w-4 mr-2" />
              <span>{isFiltersOpen ? t("analysis-hide-filters") : t("analysis-show-filters")} {t("analysis-filters-label")}</span>
              <ChevronsUpDown className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}

        <div className={cn("grid gap-6", isFiltersOpen ? "grid-cols-4" : "grid-cols-1")}>
          <div className={cn("col-span-3 relative", !isFiltersOpen && "col-span-1")}>
            {(isFetchingViewDetails || isLoadingViewDetails) && (
              <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-10">
                <Spinner className="h-8 w-8" />
              </div>
            )}
            {showTable && viewDetails && (
              <div>
                <h2 className="text-2xl font-bold mb-4">{t("analysis-table-title")}</h2>
                <PlayersTable
                  viewId={selectedViewId}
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