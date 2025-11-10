import React from 'react';
import { useLanguage } from '../lib/LanguageContext';
import { getTranslation } from '../lib/translations';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface FilterBarProps {
  competitionFilter: string;
  setCompetitionFilter: (value: string) => void;
  positionFilter: string;
  setPositionFilter: (value: string) => void;
  homeAwayFilter: string;
  setHomeAwayFilter: (value: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  competitionFilter,
  setCompetitionFilter,
  positionFilter,
  setPositionFilter,
  homeAwayFilter,
  setHomeAwayFilter
}) => {
  const { language } = useLanguage();

  const competitions = ['All', 'League', 'Cup', 'European', 'Friendly'];
  const positions = ['All', 'ST', 'LW', 'RW', 'CAM', 'CM', 'CDM', 'LB', 'RB', 'CB', 'GK'];
  const homeAway = ['All', 'Home', 'Away'];

  return (
    <div className="flex gap-2 sm:gap-4 flex-wrap">
      <div className="flex-1 min-w-[140px] sm:min-w-[180px]">
        <Select value={competitionFilter} onValueChange={setCompetitionFilter}>
          <SelectTrigger className="bg-[#FDD835] border-primary text-[#1A1A1A]">
            <SelectValue placeholder={getTranslation(language, 'filters.allCompetitions')} />
          </SelectTrigger>
          <SelectContent>
            {competitions.map(comp => (
              <SelectItem key={comp} value={comp}>
                {comp === 'All' ? getTranslation(language, 'filters.allCompetitions') : comp}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 min-w-[140px] sm:min-w-[180px]">
        <Select value={positionFilter} onValueChange={setPositionFilter}>
          <SelectTrigger className="bg-[#FDD835] border-primary text-[#1A1A1A]">
            <SelectValue placeholder={getTranslation(language, 'filters.allPositions')} />
          </SelectTrigger>
          <SelectContent>
            {positions.map(pos => (
              <SelectItem key={pos} value={pos}>
                {pos === 'All' ? getTranslation(language, 'filters.allPositions') : pos}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 min-w-[140px] sm:min-w-[180px]">
        <Select value={homeAwayFilter} onValueChange={setHomeAwayFilter}>
          <SelectTrigger className="bg-[#FDD835] border-primary text-[#1A1A1A]">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            {homeAway.map(ha => (
              <SelectItem key={ha} value={ha}>
                {ha === 'All' ? 'All' : ha === 'Home' ? getTranslation(language, 'home') : getTranslation(language, 'away')}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
