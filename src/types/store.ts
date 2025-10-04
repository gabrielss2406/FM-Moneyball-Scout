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

export interface PlayerStore {
  players: Player[];
  hiddenPlayers: string[];
  selectedPlayers: string[];
  filters: {
    position: string;
    ageMin: number;
    ageMax: number;
    overallMin: number;
    scoreMin: number;
  };
  searchTerm: string;
  setPlayers: (players: Player[]) => void;
  hidePlayer: (id: string) => void;
  setSelectedPlayers: (ids: string[]) => void;
  setFilters: (filters: Partial<PlayerStore['filters']>) => void;
  setSearchTerm: (term: string) => void;
  getFilteredPlayers: () => Player[];
}