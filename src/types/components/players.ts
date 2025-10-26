import { Player } from "@/types/store";

export interface PlayerFiltersProps {
  onFiltersChange: (filters: unknown) => void;
}

export interface PlayerRadarChartProps {
  data: {
    attribute: string;
    value: number;
    fill: string;
  }[];
  className?: string;
}

export interface ColumnDef<TData> {
  id: string;
  header: string;
  accessorKey: keyof TData | string;
  isNumeric?: boolean;
  cell?: (props: { row: TData; getValue: (key: keyof TData | string) => unknown }) => React.ReactNode;
}

export interface PlayersTableProps<TData> {
  viewId?: string;
  columns: ColumnDef<TData>[];
  data: TData[];
  columnVisibility: Record<string, boolean>;
  setColumnVisibility: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  orderedColumns: ColumnDef<TData>[];
  setOrderedColumns: React.Dispatch<React.SetStateAction<ColumnDef<TData>[]>>;
  handleMoveColumn: (columnId: string, direction: "left" | "right") => void;
  onResetColumns: () => void;
  onSaveFormat: () => void;
  onHidePlayer: (playerId: string) => void;
  requestSort: (key: string) => void;
  sortConfig: { key: string; direction: 'ascending' | 'descending' } | null;
}