import { create } from 'zustand';
import { Player, PlayerStore } from '@/types/store';

const initialFilters = {
  min_age: 15,
  max_age: 50,
  min_salary: 0,
  max_salary: 1000000,
  min_games: 0,
  max_games: 100,
  contract_range_end: undefined,
  contract_range_start: undefined,
  min_avg_rating: 0,
  max_avg_rating: 10,
  min_height: 150,
  max_height: 220,
};

const defaultFilters = {
  min_age: undefined,
  max_age: undefined,
  min_salary: undefined,
  max_salary: undefined,
  min_games: undefined,
  max_games: undefined,
  contract_range_end: undefined,
  contract_range_start: undefined,
  min_avg_rating: undefined,
  max_avg_rating: undefined,
  min_height: undefined,
  max_height: undefined,
};

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  players: [],
  hiddenPlayers: [],
  selectedPlayers: [],
  filters: initialFilters,
  appliedFilters: defaultFilters,
  searchTerm: '',
  filtersInitialized: false,
  remainingAttempts: 3,
  
  setPlayers: (players) => set({ players }),
  hidePlayers: (ids) => set((state) => ({ 
    hiddenPlayers: [...new Set([...state.hiddenPlayers, ...ids])],
    selectedPlayers: state.selectedPlayers.filter(id => !ids.includes(id))
  })),
  setSelectedPlayers: (ids) => set({ selectedPlayers: ids }),
  setFilters: (newFilters) => set(state => ({ 
    filters: { ...state.filters, ...newFilters } 
  })),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setFiltersInitialized: (initialized) => set({ filtersInitialized: initialized }),
  applyFilters: () => set(state => ({ appliedFilters: state.filters })),
  clearFilters: () => set({ filters: initialFilters, appliedFilters: defaultFilters }),
  showAllPlayers: () => set({ hiddenPlayers: [] }),
  clearHiddenPlayers: () => set({ hiddenPlayers: [] }),
  decrementAttempts: () => set((state) => ({ remainingAttempts: Math.max(0, state.remainingAttempts - 1) })),}));
