import { Player } from "@/types/store";

export interface PlayerFiltersProps {
  onFiltersChange: (filters: any) => void;
}

export interface PlayerRadarChartProps {
  data: {
    attribute: string;
    value: number;
    fill: string;
  }[];
  className?: string;
}

export interface PlayersTableProps {
  players: Player[];
}