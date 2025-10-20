import { create } from 'zustand';
import { Player, PlayerStore } from '@/types/store';

const initialFilters = {
  min_age: 15,
  max_age: 50,
  min_salary: 0,
  max_salary: 500000,
  min_games_avg: 0,
  max_games_avg: 50,
  contract_end_before: undefined,
  contract_end_after: undefined,
  min_avg_rating: 0,
  max_avg_rating: 10,
  min_height: 150,
  max_height: 220,
};

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  players: [],
  hiddenPlayers: [],
  selectedPlayers: [],
  filters: initialFilters,
  appliedFilters: initialFilters,
  searchTerm: '',
  filtersInitialized: false,
  
  setPlayers: (players) => set({ players }),
  hidePlayer: (id) => set(state => ({ hiddenPlayers: [...state.hiddenPlayers, id] })),
  setSelectedPlayers: (ids) => set({ selectedPlayers: ids }),
  setFilters: (newFilters) => set(state => ({ 
    filters: { ...state.filters, ...newFilters } 
  })),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setFiltersInitialized: (initialized) => set({ filtersInitialized: initialized }),
  applyFilters: () => set(state => ({ appliedFilters: state.filters })),
}));
