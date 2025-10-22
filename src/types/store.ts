export interface Player {
  id: string;
  name: string;
  age: number;
  club: string;
  position: string;
  nationality: string;
  [key: string]: any;
}

export interface Filters {
  min_age: number;
  max_age: number;
  min_salary?: number;
  max_salary?: number;
  min_games_avg?: number;
  max_games_avg?: number;
  contract_end_before?: string;
  contract_end_after?: string;
  min_avg_rating: number;
  max_avg_rating: number;
  min_height: number;
  max_height: number;
}

export interface PlayerStore {
  players: Player[];
  hiddenPlayers: string[];
  selectedPlayers: string[];
  filters: Filters;
  appliedFilters: Filters;
  searchTerm: string;
  filtersInitialized: boolean;
  setPlayers: (players: Player[]) => void;
  hidePlayers: (ids: string[]) => void;
  setSelectedPlayers: (ids: string[]) => void;
  setFilters: (newFilters: Partial<Filters>) => void;
  setSearchTerm: (term: string) => void;
  setFiltersInitialized: (initialized: boolean) => void;
  applyFilters: () => void;
  clearFilters: () => void;
}