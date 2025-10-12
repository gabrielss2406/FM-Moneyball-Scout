import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Search, Filter, Download, Star, Plus, EyeOff, Maximize, Minimize, ArrowLeft, ArrowRight, RotateCcw, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlayersTableProps, ColumnDef } from "@/types/components/players";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { useToast } from "@/components/ui/use-toast";

export function PlayersTable<TData extends Record<string, unknown>>({
  columns,
  data,
  columnVisibility,
  setColumnVisibility,
  orderedColumns,
  setOrderedColumns,
  handleMoveColumn,
  onResetColumns,
  onSaveFormat,
}: PlayersTableProps<TData>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isFullScreen, setIsFullScreen] = useState(false);
  const { toast } = useToast();

  const filteredData = data.filter(item =>
    Object.values(item).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const visibleColumns = orderedColumns.filter(column => columnVisibility[column.id]);

  const handleExportToXLSX = () => {
    const headers = visibleColumns.map(col => col.header);
    const dataToExport = filteredData.map(row =>
      visibleColumns.map(col => {
        const value = col.cell ? col.cell({ row, getValue: (key) => row[key] }) : String(row[col.accessorKey]);
        return value;
      })
    );

    const ws = XLSX.utils.aoa_to_sheet([headers, ...dataToExport]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Jogadores");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([wbout], { type: "application/octet-stream" }), "jogadores.xlsx");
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
      {/* Main Content */}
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
                <Button variant="outline" size="sm" onClick={handleResetClick}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Resetar
                </Button>
                <Button variant="outline" size="sm" onClick={handleSaveClick}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Formato
                </Button>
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
                    {visibleColumns.map((column) => (
                      <TableHead key={column.id}>
                        <div className="flex items-center space-x-2">
                          <span>{column.header}</span>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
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
                  {filteredData.map((row, rowIndex) => (
                    <TableRow key={rowIndex} className="cursor-pointer">
                      {visibleColumns.map((column) => (
                        <TableCell key={column.id}>
                          {column.cell ? column.cell({ row, getValue: (key) => row[key] }) : String(row[column.accessorKey])}
                        </TableCell>
                      ))}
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