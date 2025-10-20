import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Search, Filter, Download, Star, Plus, EyeOff, Maximize, Minimize, ArrowLeft, ArrowRight, RotateCcw, Save, ArrowUp, ArrowDown, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlayersTableProps, ColumnDef } from "@/types/components/players";
import ExcelJS from 'exceljs';
import { useToast } from "@/components/ui/use-toast";

// Helper function to get color based on value
const getColorForValue = (value: number, min: number, max: number): React.CSSProperties => {
  if (value === null || isNaN(value)) return {};

  if (max === min) {
    return {};
  }

  const normalized = (value - min) / (max - min);
  const hue = normalized * 120;

  return {
    color: `hsl(${hue}, 100%, 40%)`,
  };
};


export function PlayersTable<TData extends Record<string, unknown> & { id: string }>({ 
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
  const [searchTerm, setSearchTerm] = useState("");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
  const { toast } = useToast();

  const filteredData = data.filter(item =>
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

  const handleExportToXLSX = async () => {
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

    filteredData.forEach(row => {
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
    toast({
      title: "Formato Resetado",
      description: "A ordem e visibilidade das colunas foram resetadas.",
    });
  };

  const handleSaveClick = () => {
    onSaveFormat();
    toast({
      title: "Formato Salvo",
      description: "A ordem e visibilidade das colunas foram salvas.",
    });
  };

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-4 gap-6", isFullScreen && "fixed inset-0 z-50 bg-background p-4 lg:grid-cols-1")}>
      <div className={cn("lg:col-span-3", "lg:col-span-4", isFullScreen && "lg:col-span-1 w-full h-full")}>
        <Card className={cn(isFullScreen && "h-full")}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Análise de Jogadores
                <Badge variant="secondary" className="ml-2">
                  {filteredData.length} jogadores
                </Badge>
              </CardTitle>
              <div className="flex items-center gap-2">
                <AlertDialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Resetar
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Isso irá resetar a ordem e a visibilidade das colunas para o padrão.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction onClick={handleResetClick}>Confirmar</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <AlertDialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Formato
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Salvar Formato?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Isso irá salvar a ordem e visibilidade atual das colunas para esta view.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction onClick={handleSaveClick}>Salvar</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <Button variant="outline" size="sm" onClick={handleExportToXLSX}>
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="ml-auto">
                      Colunas
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Alternar Colunas</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {orderedColumns.map((column) => {
                      return (
                        <DropdownMenuCheckboxItem
                          key={column.id}
                          className="capitalize flex items-center justify-between"
                          checked={columnVisibility[column.id]}
                          onCheckedChange={(value) =>
                            setColumnVisibility((prev) => ({
                              ...prev,
                              [column.id]: value,
                            }))
                          }
                        >
                          {column.header}
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMoveColumn(column.id, "left");
                              }}
                              disabled={orderedColumns.findIndex(col => col.id === column.id) === 0}
                            >
                              <ArrowLeft className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMoveColumn(column.id, "right");
                              }}
                              disabled={orderedColumns.findIndex(col => col.id === column.id) === orderedColumns.length - 1}
                            >
                              <ArrowRight className="h-3 w-3" />
                            </Button>
                          </div>
                        </DropdownMenuCheckboxItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" size="sm" onClick={() => setIsFullScreen(!isFullScreen)}>
                  {isFullScreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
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
            <ScrollArea className="h-[calc(100vh-200px)] w-full rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ações</TableHead>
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
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Opções da Coluna</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuCheckboxItem
                                checked={columnVisibility[column.id]}
                                onCheckedChange={(value) =>
                                  setColumnVisibility((prev) => ({
                                    ...prev,
                                    [column.id]: value,
                                  }))
                                }
                              >
                                Ocultar
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuSeparator />
                              <div className="flex items-center justify-between px-2 py-1.5 text-sm">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMoveColumn(column.id, "left");
                                  }}
                                  disabled={orderedColumns.findIndex(col => col.id === column.id) === 0}
                                >
                                  <ArrowLeft className="h-3 w-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMoveColumn(column.id, "right");
                                  }}
                                  disabled={orderedColumns.findIndex(col => col.id === column.id) === orderedColumns.length - 1}
                                >
                                  <ArrowRight className="h-3 w-3" />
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
                  {filteredData.map((row) => (
                    <TableRow key={row.id} className="cursor-pointer">
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onHidePlayer(row.id)}
                        >
                          <EyeOff className="h-4 w-4" />
                        </Button>
                      </TableCell>
                      {visibleColumns.map((column) => {
                        const cellValue = row[column.accessorKey as string];
                        const stats = columnStats[column.id];
                        const cellStyle = column.isNumeric && typeof cellValue === 'number' && stats
                          ? getColorForValue(cellValue, stats.min, stats.max)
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