import * as React from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ColumnDef } from "@/types/components/players";

interface ColumnSettingsProps<TData> {
  columns: ColumnDef<TData>[];
  columnVisibility: Record<string, boolean>;
  setColumnVisibility: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  orderedColumns: ColumnDef<TData>[];
  setOrderedColumns: React.Dispatch<React.SetStateAction<ColumnDef<TData>[]>>;
  resetColumns: () => void;
}

export function ColumnSettings<TData extends Record<string, any>>({
  columns,
  columnVisibility,
  setColumnVisibility,
  orderedColumns,
  setOrderedColumns,
  resetColumns,
}: ColumnSettingsProps<TData>) {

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

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="ml-auto">
          Colunas
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Alternar Colunas</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem onClick={resetColumns}>
          Resetar Colunas
        </DropdownMenuCheckboxItem>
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
  );
}
