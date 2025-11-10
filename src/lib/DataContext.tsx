import React, { createContext, useContext, useState, useEffect } from 'react';
import { Match, AnalysisItem, Drill, Club, Season, mockSeasons, mockAnalysisItems, positionOptions, PositionChip } from './mockData';

interface DataContextType {
  // Season & Club Management
  seasons: Season[];
  currentSeasonId: string;
  currentClubId: string;
  currentSeason: Season | undefined;
  currentClub: Club | undefined;
  setCurrentSeasonId: (id: string) => void;
  setCurrentClubId: (id: string) => void;
  addSeason: (season: Omit<Season, 'id'>) => void;
  updateSeason: (id: string, season: Partial<Season>) => void;
  deleteSeason: (id: string) => void;
  addClub: (seasonId: string, club: Omit<Club, 'id'>) => void;
  updateClub: (seasonId: string, clubId: string, club: Partial<Club>) => void;
  deleteClub: (seasonId: string, clubId: string) => void;
  
  // Match Management
  matches: Match[];
  teams: string[];
  positions: PositionChip[];
  addMatch: (match: Omit<Match, 'id'>) => void;
  addTeam: (team: string) => void;
  updateMatch: (id: string, match: Partial<Match>) => void;
  deleteMatch: (id: string) => void;
  getLatestMatch: () => Match | undefined;
  
  // Analysis & Drills
  analysisItems: AnalysisItem[];
  drills: Drill[];
  addAnalysisItem: (item: Omit<AnalysisItem, 'id'>) => void;
  updateAnalysisItem: (id: string, item: Partial<AnalysisItem>) => void;
  deleteAnalysisItem: (id: string) => void;
  addDrill: (drill: Omit<Drill, 'id'>) => void;
  updateDrill: (id: string, drill: Partial<Drill>) => void;
  deleteDrill: (id: string) => void;
  
  // Edit Mode
  editMode: boolean;
  setEditMode: (mode: boolean) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize seasons from localStorage or use mock data
  const [seasons, setSeasons] = useState<Season[]>(() => {
    const stored = localStorage.getItem('or-benda-seasons');
    return stored ? JSON.parse(stored) : mockSeasons;
  });

  const [currentSeasonId, setCurrentSeasonIdState] = useState<string>(() => {
    const stored = localStorage.getItem('or-benda-current-season');
    return stored || (seasons.length > 0 ? seasons[0].id : '');
  });

  const [currentClubId, setCurrentClubIdState] = useState<string>(() => {
    const stored = localStorage.getItem('or-benda-current-club');
    if (stored) return stored;
    const currentSeason = seasons.find(s => s.id === currentSeasonId);
    return currentSeason && currentSeason.clubs.length > 0 ? currentSeason.clubs[0].id : '';
  });

  const [editMode, setEditMode] = useState(false);

  const [teams, setTeams] = useState<string[]>(() => {
    const stored = localStorage.getItem('or-benda-teams');
    if (stored) {
      return JSON.parse(stored);
    }
    // Extract unique teams from all matches across all seasons and clubs
    const allMatches = seasons.flatMap(s => s.clubs.flatMap(c => c.matches));
    const uniqueTeams = Array.from(new Set(allMatches.map(m => m.opponent))).sort();
    return uniqueTeams;
  });

  // Computed values
  const currentSeason = seasons.find(s => s.id === currentSeasonId);
  const currentClub = currentSeason?.clubs.find(c => c.id === currentClubId);
  const matches = currentClub?.matches || [];
  const drills = currentClub?.drills || [];
  const analysisItems = currentClub?.analysisItems || [];

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('or-benda-seasons', JSON.stringify(seasons));
  }, [seasons]);

  useEffect(() => {
    localStorage.setItem('or-benda-current-season', currentSeasonId);
  }, [currentSeasonId]);

  useEffect(() => {
    localStorage.setItem('or-benda-current-club', currentClubId);
  }, [currentClubId]);

  useEffect(() => {
    localStorage.setItem('or-benda-teams', JSON.stringify(teams));
  }, [teams]);

  // Season Management Functions
  const setCurrentSeasonId = (id: string) => {
    setCurrentSeasonIdState(id);
    const newSeason = seasons.find(s => s.id === id);
    if (newSeason && newSeason.clubs.length > 0) {
      setCurrentClubIdState(newSeason.clubs[0].id);
    }
  };

  const setCurrentClubId = (id: string) => {
    setCurrentClubIdState(id);
  };

  const addSeason = (seasonData: Omit<Season, 'id'>) => {
    const newSeason: Season = {
      ...seasonData,
      id: Date.now().toString()
    };
    setSeasons(prev => [...prev, newSeason]);
    setCurrentSeasonIdState(newSeason.id);
    if (newSeason.clubs.length > 0) {
      setCurrentClubIdState(newSeason.clubs[0].id);
    }
  };

  const updateSeason = (id: string, seasonData: Partial<Season>) => {
    setSeasons(prev => prev.map(s => s.id === id ? { ...s, ...seasonData } : s));
  };

  const deleteSeason = (id: string) => {
    setSeasons(prev => {
      const filtered = prev.filter(s => s.id !== id);
      if (id === currentSeasonId && filtered.length > 0) {
        setCurrentSeasonIdState(filtered[0].id);
        if (filtered[0].clubs.length > 0) {
          setCurrentClubIdState(filtered[0].clubs[0].id);
        }
      }
      return filtered;
    });
  };

  const addClub = (seasonId: string, clubData: Omit<Club, 'id'>) => {
    const newClub: Club = {
      ...clubData,
      id: Date.now().toString()
    };
    setSeasons(prev => prev.map(s => 
      s.id === seasonId 
        ? { ...s, clubs: [...s.clubs, newClub] }
        : s
    ));
    if (seasonId === currentSeasonId) {
      setCurrentClubIdState(newClub.id);
    }
  };

  const updateClub = (seasonId: string, clubId: string, clubData: Partial<Club>) => {
    setSeasons(prev => prev.map(s => 
      s.id === seasonId 
        ? { 
            ...s, 
            clubs: s.clubs.map(c => c.id === clubId ? { ...c, ...clubData } : c)
          }
        : s
    ));
  };

  const deleteClub = (seasonId: string, clubId: string) => {
    setSeasons(prev => prev.map(s => {
      if (s.id === seasonId) {
        const filtered = s.clubs.filter(c => c.id !== clubId);
        if (seasonId === currentSeasonId && clubId === currentClubId && filtered.length > 0) {
          setCurrentClubIdState(filtered[0].id);
        }
        return { ...s, clubs: filtered };
      }
      return s;
    }));
  };

  // Match Management Functions
  const addMatch = (matchData: Omit<Match, 'id'>) => {
    if (!currentSeason || !currentClub) return;
    
    const newMatch: Match = {
      ...matchData,
      id: Date.now().toString()
    };
    
    updateClub(currentSeason.id, currentClub.id, {
      matches: [newMatch, ...(currentClub.matches || [])]
    });
  };

  const addTeam = (team: string) => {
    const trimmedTeam = team.trim();
    if (trimmedTeam && !teams.includes(trimmedTeam)) {
      setTeams(prev => [...prev, trimmedTeam].sort());
    }
  };

  const updateMatch = (id: string, matchData: Partial<Match>) => {
    if (!currentSeason || !currentClub) return;
    
    updateClub(currentSeason.id, currentClub.id, {
      matches: currentClub.matches.map(m => m.id === id ? { ...m, ...matchData } : m)
    });
  };

  const deleteMatch = (id: string) => {
    if (!currentSeason || !currentClub) return;
    
    updateClub(currentSeason.id, currentClub.id, {
      matches: currentClub.matches.filter(m => m.id !== id)
    });
  };

  const getLatestMatch = () => {
    return matches[0];
  };

  // Analysis Item Management Functions
  const addAnalysisItem = (itemData: Omit<AnalysisItem, 'id'>) => {
    if (!currentSeason || !currentClub) return;
    
    const newItem: AnalysisItem = {
      ...itemData,
      id: `analysis-${Date.now()}`
    };
    
    updateClub(currentSeason.id, currentClub.id, {
      analysisItems: [...currentClub.analysisItems, newItem]
    });
  };

  const updateAnalysisItem = (id: string, itemData: Partial<AnalysisItem>) => {
    if (!currentSeason || !currentClub) return;
    
    updateClub(currentSeason.id, currentClub.id, {
      analysisItems: currentClub.analysisItems.map(a => a.id === id ? { ...a, ...itemData } : a)
    });
  };

  const deleteAnalysisItem = (id: string, seasonId?: string, clubId?: string) => {
    const targetSeasonId = seasonId || currentSeason?.id;
    const targetClubId = clubId || currentClub?.id;
    
    if (!targetSeasonId || !targetClubId) {
      // If no specific season/club provided, search all
      seasons.forEach(season => {
        season.clubs.forEach(club => {
          const hasItem = club.analysisItems.some(a => a.id === id);
          if (hasItem) {
            updateClub(season.id, club.id, {
              analysisItems: club.analysisItems.filter(a => a.id !== id)
            });
          }
        });
      });
      return;
    }
    
    const targetSeason = seasons.find(s => s.id === targetSeasonId);
    const targetClub = targetSeason?.clubs.find(c => c.id === targetClubId);
    
    if (!targetSeason || !targetClub) return;
    
    updateClub(targetSeason.id, targetClub.id, {
      analysisItems: targetClub.analysisItems.filter(a => a.id !== id)
    });
  };

  // Drill Management Functions
  const addDrill = (drillData: Omit<Drill, 'id'>) => {
    if (!currentSeason || !currentClub) return;
    
    const newDrill: Drill = {
      ...drillData,
      id: `drill-${Date.now()}`
    };
    
    updateClub(currentSeason.id, currentClub.id, {
      drills: [...currentClub.drills, newDrill]
    });
  };

  const updateDrill = (id: string, drillData: Partial<Drill>) => {
    if (!currentSeason || !currentClub) return;
    
    updateClub(currentSeason.id, currentClub.id, {
      drills: currentClub.drills.map(d => d.id === id ? { ...d, ...drillData } : d)
    });
  };

  const deleteDrill = (id: string, seasonId?: string, clubId?: string) => {
    const targetSeasonId = seasonId || currentSeason?.id;
    const targetClubId = clubId || currentClub?.id;
    
    if (!targetSeasonId || !targetClubId) {
      // If no specific season/club provided, search all
      seasons.forEach(season => {
        season.clubs.forEach(club => {
          const hasItem = club.drills.some(d => d.id === id);
          if (hasItem) {
            updateClub(season.id, club.id, {
              drills: club.drills.filter(d => d.id !== id)
            });
          }
        });
      });
      return;
    }
    
    const targetSeason = seasons.find(s => s.id === targetSeasonId);
    const targetClub = targetSeason?.clubs.find(c => c.id === targetClubId);
    
    if (!targetSeason || !targetClub) return;
    
    updateClub(targetSeason.id, targetClub.id, {
      drills: targetClub.drills.filter(d => d.id !== id)
    });
  };

  return (
    <DataContext.Provider 
      value={{ 
        // Season & Club
        seasons,
        currentSeasonId,
        currentClubId,
        currentSeason,
        currentClub,
        setCurrentSeasonId,
        setCurrentClubId,
        addSeason,
        updateSeason,
        deleteSeason,
        addClub,
        updateClub,
        deleteClub,
        
        // Matches
        matches, 
        teams, 
        positions: positionOptions,
        addMatch, 
        addTeam,
        updateMatch, 
        deleteMatch,
        getLatestMatch,
        
        // Analysis & Drills
        analysisItems,
        drills,
        addAnalysisItem,
        updateAnalysisItem,
        deleteAnalysisItem,
        addDrill,
        updateDrill,
        deleteDrill,
        
        // Edit Mode
        editMode,
        setEditMode
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
