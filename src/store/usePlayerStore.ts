import { create } from 'zustand';
import { Player, PlayerStore } from '@/types/store';

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  players: [],
  hiddenPlayers: [],
  selectedPlayers: [],
  filters: {
    position: 'all',
    ageMin: 16,
    ageMax: 40,
    overallMin: 50,
    scoreMin: 0,
  },
  searchTerm: '',
  
  setPlayers: (players) => set({ players }),
  hidePlayer: (id) => set(state => ({ hiddenPlayers: [...state.hiddenPlayers, id] })),
  setSelectedPlayers: (ids) => set({ selectedPlayers: ids }),
  setFilters: (newFilters) => set(state => ({ 
    filters: { ...state.filters, ...newFilters } 
  })),
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  getFilteredPlayers: () => {
    const { players, hiddenPlayers, filters, searchTerm } = get();
    return players.filter(player => {
      if (hiddenPlayers.includes(player.id)) return false;

      const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           player.club.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPosition = filters.position === 'all' || player.position === filters.position;
      const matchesAge = player.age >= filters.ageMin && player.age <= filters.ageMax;
      const matchesOverall = player.overall >= filters.overallMin;
      const matchesScore = player.moneyballScore >= filters.scoreMin;
      
      return matchesSearch && matchesPosition && matchesAge && matchesOverall && matchesScore;
    });
  },
}));
