export interface Player {
  id: string;
  name: string;
  position: string;
  age: number;
  club: string;
  overall: number;
  potential: number;
  value: string;
  moneyballScore: number;
  wage?: number;
  games_avg?: number | { total: number; substitute: number };
  contract_until?: string;
  rating?: number;
  height?: number;
  attributes: {
    pace: number;
    shooting: number;
    passing: number;
    defending: number;
    physical: number;
    technical: number;
    mental: number;
  };
}

export interface View {
  view: {
    player_data: Player[];
  };
}

export interface PlayerStore {
  players: Player[];
  hiddenPlayers: string[];
  selectedPlayers: string[];
  filters: {
    min_age: number;
    max_age: number;
    min_salary: number;
    max_salary: number;
    min_games_avg: number;
    max_games_avg: number;
    contract_end_before?: string;
    contract_end_after?: string;
    min_avg_rating: number;
    max_avg_rating: number;
    min_height: number;
    max_height: number;
  };
  appliedFilters: {
    min_age: number;
    max_age: number;
    min_salary: number;
    max_salary: number;
    min_games_avg: number;
    max_games_avg: number;
    contract_end_before?: string;
    contract_end_after?: string;
    min_avg_rating: number;
    max_avg_rating: number;
    min_height: number;
    max_height: number;
  };
  searchTerm: string;
  filtersInitialized: boolean;
  setPlayers: (players: Player[]) => void;
  hidePlayer: (id: string) => void;
  setSelectedPlayers: (ids: string[]) => void;
  setFilters: (filters: Partial<PlayerStore['filters']>) => void;
  setSearchTerm: (term: string) => void;
  setFiltersInitialized: (initialized: boolean) => void;
  applyFilters: () => void;
  clearFilters: () => void;
}