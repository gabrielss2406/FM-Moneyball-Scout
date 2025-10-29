import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Search, Filter, Download, Star, Plus, EyeOff, Maximize, Minimize, ArrowLeft, ArrowRight, RotateCcw, Save, ArrowUp, ArrowDown, ChevronsUpDown, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlayersTableProps, ColumnDef } from "@/types/components/players";
import ExcelJS from 'exceljs';
import { useToast } from "@/components/ui/use-toast";
import * as React from "react";
import { usePlayerStore } from "@/store/playerStore";
import { AnalyzeWithAIButton } from "./AnalyzeWithAIButton";
import { useFlag } from "@unleash/proxy-client-react";
import { INVERTED_COLOR_KEYWORDS_INCLUDES, INVERTED_COLOR_KEYWORDS_EXACT } from "@/lib/constants";
import { useTranslate } from "@tolgee/react";

const getColorForValue = (value: number, min: number, max: number, columnId: string): React.CSSProperties => {
  if (value === null || isNaN(value)) return {};

  if (max === min) {
    return {};
  }

  let normalized = (value - min) / (max - min);

  const lowerCaseColumnId = columnId.toLowerCase();
  if (
    INVERTED_COLOR_KEYWORDS_INCLUDES.some(keyword => lowerCaseColumnId.includes(keyword)) ||
    INVERTED_COLOR_KEYWORDS_EXACT.some(keyword => lowerCaseColumnId === keyword)
  ) {
    normalized = 1 - normalized;
  }

  const hue = normalized * 120;

  return {
    color: `hsl(${hue}, 100%, 40%)`,
  };
};

function ColumnMenuItem<TData>({
  column,
  orderedColumns,
  columnVisibility,
  setColumnVisibility,
  handleMoveColumn,
  handleOrderChange
}: {
  column: ColumnDef<TData>;
  orderedColumns: ColumnDef<TData>[];
  columnVisibility: Record<string, boolean>;
  setColumnVisibility: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  handleMoveColumn: (columnId: string, direction: "left" | "right") => void;
  handleOrderChange: (columnId: string, newPosition: number) => void;
}) {
  const isVisible = columnVisibility[column.id];
  const currentIndex = orderedColumns.findIndex((col) => col.id === column.id);
  const currentPosition = currentIndex + 1;

  const [tempValue, setTempValue] = React.useState<number | string>(currentPosition);

  React.useEffect(() => {
    setTempValue(currentPosition);
  }, [currentPosition]);

  const applyReorder = () => {
    const newPosition = parseInt(tempValue as string);
    if (!isNaN(newPosition) && newPosition !== currentPosition) {
      handleOrderChange(column.id, newPosition);
    } else {
      setTempValue(currentPosition);
    }
  };

  return (
    <div className="capitalize flex items-center justify-between gap-3 pr-2 px-2 py-1 hover:bg-accent rounded-md transition-colors">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <input
          type="number"
          min="1"
          max={orderedColumns.length}
          value={tempValue}
          onChange={(e) => {
            const value = e.target.value === "" ? "" : parseInt(e.target.value);
            if (value === "" || (!isNaN(value) && value >= 1 && value <= orderedColumns.length)) {
              setTempValue(value);
            }
          }}
          onBlur={applyReorder}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              applyReorder();
            }
            e.stopPropagation();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onFocus={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="w-12 h-7 px-2 text-sm font-medium border rounded-md text-center bg-background hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />

        <span className={`truncate ${!isVisible ? 'opacity-50' : ''}`}>
          {column.header}
        </span>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={(e) => {
            e.stopPropagation();
            setColumnVisibility((prev) => ({
              ...prev,
              [column.id]: !isVisible,
            }));
          }}
        >
          {isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={(e) => {
            e.stopPropagation();
            handleMoveColumn(column.id, "left");
          }}
          disabled={currentIndex === 0}
        >
          <ArrowLeft className="h-3 w-3" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={(e) => {
            e.stopPropagation();
            handleMoveColumn(column.id, "right");
          }}
          disabled={currentIndex === orderedColumns.length - 1}
        >
          <ArrowRight className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}

export function PlayersTable<TData extends Record<string, unknown> & { id: string }>({
  viewId,
  columns,
  data,
  columnVisibility,
  setColumnVisibility,
  orderedColumns,
  setOrderedColumns,
  handleMoveColumn,
  onResetColumns,
  onSaveFormat,
  onHidePlayer,
  requestSort,
  sortConfig,
}: PlayersTableProps<TData>) {
  const { t } = useTranslate();
  const [searchTerm, setSearchTerm] = useState("");
  const [columnSearchTerm, setColumnSearchTerm] = useState("");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
  const [editingPosition, setEditingPosition] = useState<{ [key: string]: string }>({});
  const [lastSelectedPlayerId, setLastSelectedPlayerId] = useState<string | null>(null);
  const { toast } = useToast();
  const { selectedPlayers, setSelectedPlayers, hidePlayers, showAllPlayers, hiddenPlayers } = usePlayerStore();
  const analyzeWithAiEnabled = useFlag('analyze-players-with-ai');

  const filteredData = data.filter(item => !hiddenPlayers.includes(item.id)).filter(item =>
    Object.values(item).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const visibleColumns = orderedColumns.filter(column => columnVisibility[column.id]);

  const columnStats = useMemo(() => {
    const stats: Record<string, { min: number; max: number; avg: number }> = {};

    columns.forEach(col => {
      if (col.isNumeric) {
        const values = data
          .map(row => row[col.accessorKey as string])
          .filter(value => typeof value === 'number' && !isNaN(value)) as number[];

        if (values.length > 0) {
          const min = Math.min(...values);
          const max = Math.max(...values);
          const avg = values.reduce((acc, val) => acc + val, 0) / values.length;
          stats[col.id] = { min, max, avg };
        }
      }
    });

    return stats;
  }, [data, columns]);

  const handleExportToXLSX = async (exportData?: TData[]) => {
    const dataToExport = exportData || filteredData;
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Jogadores');

    const headers = visibleColumns.map(col => col.header);
    worksheet.addRow(headers);

    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE0E0E0' }
    };

    dataToExport.forEach(row => {
      const rowData = visibleColumns.map(col => {
        const value = col.cell
          ? col.cell({ row, getValue: (key) => row[key] })
          : row[col.accessorKey] == null ? '' : String(row[col.accessorKey]);
        return value;
      });
      worksheet.addRow(rowData);
    });

    worksheet.columns.forEach(column => {
      column.width = 15;
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jogadores.xlsx';
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const handleResetClick = () => {
    onResetColumns();
    showAllPlayers();
    toast({
      title: "Formato Resetado",
      description: "A ordem, visibilidade das colunas e jogadores ocultos foram resetados.",
    });
  };

  const handleSaveClick = () => {
    onSaveFormat();
    toast({
      title: "Formato Salvo",
      description: "A ordem e visibilidade das colunas foram salvas.",
    });
  };

  const filteredColumns = useMemo(
    () => orderedColumns.filter(column =>
      column.header.toLowerCase().includes(columnSearchTerm.toLowerCase())
    ),
    [orderedColumns, columnSearchTerm]
  );

  const handleOrderChange = (columnId: string, newPosition: number) => {
    // Validar e ajustar a posição
    const position = Math.max(1, Math.min(newPosition, orderedColumns.length));
    const targetIndex = position - 1;

    const currentIndex = orderedColumns.findIndex(col => col.id === columnId);

    if (currentIndex === targetIndex) return;

    // Criar nova ordem movendo a coluna para a posição desejada
    const newOrder = [...orderedColumns];
    const [removed] = newOrder.splice(currentIndex, 1);
    newOrder.splice(targetIndex, 0, removed);

    setOrderedColumns(newOrder);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allVisibleIds = filteredData.map(row => row.id);
      setSelectedPlayers(allVisibleIds);
    } else {
      setSelectedPlayers([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean, event: React.MouseEvent) => {
    if (event.shiftKey && lastSelectedPlayerId) {
      const lastIndex = filteredData.findIndex(player => player.id === lastSelectedPlayerId);
      const currentIndex = filteredData.findIndex(player => player.id === id);

      if (lastIndex === -1 || currentIndex === -1) {
        // Fallback to single selection if lastSelectedPlayerId is not found
        setSelectedPlayers(checked ? [...selectedPlayers, id] : selectedPlayers.filter(playerId => playerId !== id));
        setLastSelectedPlayerId(id);
        return;
      }

      const start = Math.min(lastIndex, currentIndex);
      const end = Math.max(lastIndex, currentIndex);

      const playersInRange = filteredData.slice(start, end + 1).map(player => player.id);

      let newSelectedPlayers = [...selectedPlayers];
      if (checked) {
        newSelectedPlayers = Array.from(new Set([...newSelectedPlayers, ...playersInRange]));
      } else {
        newSelectedPlayers = newSelectedPlayers.filter(playerId => !playersInRange.includes(playerId));
      }
      setSelectedPlayers(newSelectedPlayers);
    } else {
      // Normal single selection
      setSelectedPlayers(checked ? [...selectedPlayers, id] : selectedPlayers.filter(playerId => playerId !== id));
    }
    setLastSelectedPlayerId(id);
  };

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-4 gap-6", isFullScreen && "fixed inset-0 z-50 bg-background p-4 lg:grid-cols-1")}>
      <div className={cn("lg:col-span-3", "lg:col-span-4", isFullScreen && "lg:col-span-1 w-full h-full")}>
        <Card className={cn(isFullScreen && "h-full")}>
          <CardHeader className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                {t("players-table-title")}
                <Badge variant="secondary" className="ml-2">
                  {filteredData.length} {t("players-table-count")}
                </Badge>
              </CardTitle>
              <div className="relative w-full md:max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("players-table-search")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center flex-wrap gap-2">
              <AlertDialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    {t("players-table-reset")}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{t("players-table-reset-title")}</AlertDialogTitle>
                    <AlertDialogDescription>
                      {t("players-table-reset-description")}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>{t("players-table-cancel")}</AlertDialogCancel>
                    <AlertDialogAction onClick={handleResetClick}>{t("players-table-confirm")}</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <AlertDialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    {t("players-table-save")}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{t("players-table-save-title")}</AlertDialogTitle>
                    <AlertDialogDescription>
                      {t("players-table-save-description")}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>{t("players-table-cancel")}</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSaveClick}>{t("players-table-save")}</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <Button variant="outline" size="sm" onClick={() => handleExportToXLSX()}>
                <Download className="h-4 w-4 mr-2" />
                {t("players-table-export")}
              </Button>

              {selectedPlayers.length > 0 && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      {t("players-table-bulk-actions")} ({selectedPlayers.length})
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => hidePlayers(selectedPlayers)}>
                      <EyeOff className="h-4 w-4 mr-2" />
                      {t("players-table-hide-selected")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleExportToXLSX(filteredData.filter(row => selectedPlayers.includes(row.id)))}>
                      <Download className="h-4 w-4 mr-2" />
                      {t("players-table-export-selected")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              <div className="flex-grow" />
              {analyzeWithAiEnabled && (() => {
                const playersToAnalyze = selectedPlayers.length > 0
                  ? data.filter(player => selectedPlayers.includes(player.id))
                  : filteredData;
                const isSelectionModeForButton = selectedPlayers.length > 0;

                return (
                  <AnalyzeWithAIButton
                    viewId={viewId}
                    players={playersToAnalyze}
                    isSelectionMode={isSelectionModeForButton}
                  />
                );
              })()}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    {t("players-table-columns")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[550px]">
                  <DropdownMenuLabel>{t("players-table-toggle-columns")}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="px-2 py-1" onPointerDown={(e) => e.stopPropagation()}>
                    <Input
                      placeholder={t("players-table-search-columns")}
                      value={columnSearchTerm}
                      onChange={(e) => {
                        e.stopPropagation();
                        setColumnSearchTerm(e.target.value);
                      }}
                      onKeyDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                      onFocus={(e) => e.stopPropagation()}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="h-8"
                    />
                  </div>
                  <DropdownMenuSeparator />
                  <ScrollArea className="h-[250px]">
                    {filteredColumns.map((column) => (
                      <ColumnMenuItem
                        key={column.id}
                        column={column}
                        orderedColumns={orderedColumns}
                        columnVisibility={columnVisibility}
                        setColumnVisibility={setColumnVisibility}
                        handleMoveColumn={handleMoveColumn}
                        handleOrderChange={handleOrderChange}
                      />
                    ))}
                  </ScrollArea>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="outline" size="sm" onClick={() => setIsFullScreen(!isFullScreen)}>
                {isFullScreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </Button>
            </div>
          </CardHeader>

          <CardContent>
            <ScrollArea className="h-[calc(100vh-200px)] w-full rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={selectedPlayers.length === filteredData.length && filteredData.length > 0}
                          onCheckedChange={handleSelectAll}
                        />
                        <span>{t("players-table-actions")}</span>
                      </div>
                    </TableHead>
                    {visibleColumns.map((column) => (
                      <TableHead
                        key={column.id}
                        onClick={() => requestSort(column.accessorKey as string)}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center space-x-2">
                          <span>{column.header}</span>
                          {sortConfig && sortConfig.key === column.accessorKey ? (
                            sortConfig.direction === 'ascending' ? (
                              <ArrowUp className="h-4 w-4" />
                            ) : (
                              <ArrowDown className="h-4 w-4" />
                            )
                          ) : (
                            <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
                          )}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => e.stopPropagation()}>
                                <Filter className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[280px]">
                              <DropdownMenuLabel>Gerenciar Coluna</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <div className="p-3 space-y-3">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">Posição:</span>
                                  <input
                                    type="number"
                                    min="1"
                                    max={orderedColumns.length}
                                    value={editingPosition[column.id] ?? (orderedColumns.findIndex(col => col.id === column.id) + 1)}
                                    onChange={(e) => {
                                      setEditingPosition(prev => ({
                                        ...prev,
                                        [column.id]: e.target.value
                                      }));
                                    }}
                                    onBlur={(e) => {
                                      const value = parseInt(e.target.value);
                                      if (value && !isNaN(value)) {
                                        handleOrderChange(column.id, value);
                                      }
                                      setEditingPosition(prev => {
                                        const newState = { ...prev };
                                        delete newState[column.id];
                                        return newState;
                                      });
                                    }}
                                    onKeyDown={(e) => {
                                      e.stopPropagation();
                                      if (e.key === 'Enter') {
                                        const value = parseInt(e.currentTarget.value);
                                        if (value && !isNaN(value)) {
                                          handleOrderChange(column.id, value);
                                        }
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    onPointerDown={(e) => e.stopPropagation()}
                                    onFocus={(e) => e.stopPropagation()}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-16 h-8 px-2 text-sm font-medium border rounded-md text-center bg-background hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                  />
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleMoveColumn(column.id, "left");
                                    }}
                                    disabled={orderedColumns.findIndex(col => col.id === column.id) === 0}
                                  >
                                    <ArrowLeft className="h-4 w-4 mr-1" />
                                    Esquerda
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleMoveColumn(column.id, "right");
                                    }}
                                    disabled={orderedColumns.findIndex(col => col.id === column.id) === orderedColumns.length - 1}
                                  >
                                    Direita
                                    <ArrowRight className="h-4 w-4 ml-1" />
                                  </Button>
                                </div>
                                <DropdownMenuSeparator />
                                <Button
                                  variant="outline"
                                  size="sm"
                                className="w-full"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setColumnVisibility((prev) => ({
                                    ...prev,
                                    [column.id]: false,
                                  }));
                                }}
                              >
                                <EyeOff className="h-4 w-4 mr-2" />
                                {t("players-table-hide-column")}
                              </Button>
                            </div>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={visibleColumns.length + 1} className="h-24 text-muted-foreground">
                        {t("players-table-no-players")}
                      </TableCell>
                    </TableRow>
                  )}
                  {filteredData.map((row) => (
                    <TableRow key={row.id} className="cursor-pointer">
                      <TableCell onClick={(event) => handleSelectRow(row.id, !selectedPlayers.includes(row.id), event)}>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={selectedPlayers.includes(row.id)}
                            onCheckedChange={() => { }}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              onHidePlayer(row.id);
                            }}
                          >
                            <EyeOff className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                      {visibleColumns.map((column) => {
                        const cellValue = row[column.accessorKey as string];
                        const stats = columnStats[column.id];
                        const cellStyle = column.isNumeric && typeof cellValue === 'number' && stats
                          ? getColorForValue(cellValue, stats.min, stats.max, column.id)
                          : {};

                        if (column.header === 'Games') {
                          const games_avg = row.games as any;
                          if (typeof games_avg === 'object' && games_avg !== null) {
                            return <TableCell key={column.id} style={cellStyle}>{`${games_avg.total} (${games_avg.substitute})`}</TableCell>;
                          }
                        }

                        return (
                          <TableCell key={column.id} style={cellStyle}>
                            {column.cell ? column.cell({ row, getValue: (key) => row[key] }) : cellValue == null ? '' : String(cellValue)}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}