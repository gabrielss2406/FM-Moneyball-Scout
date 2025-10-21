export interface Player {
  id: string;
  name: string;
  age: number;
  club: string;
  position: string;
  nationality: string;
  [key: string]: any;
}

export interface PlayerStore {
  players: Player[];
  hiddenPlayers: string[];
  selectedPlayers: string[];
  filters: any;
  appliedFilters: any;
  searchTerm: string;
  filtersInitialized: boolean;
  setPlayers: (players: Player[]) => void;
  hidePlayers: (ids: string[]) => void;
  setSelectedPlayers: (ids: string[]) => void;
  setFilters: (newFilters: any) => void;
  setSearchTerm: (term: string) => void;
  setFiltersInitialized: (initialized: boolean) => void;
  applyFilters: () => void;
  clearFilters: () => void;
}