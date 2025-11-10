import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PositionChip } from '../lib/mockData';
import { useLanguage } from '../lib/LanguageContext';
import { useData } from '../lib/DataContext';

interface PositionChipSelectorProps {
  selectedPositions: PositionChip[];
  onChange: (positions: PositionChip[]) => void;
  label?: string;
}

export const PositionChipSelector: React.FC<PositionChipSelectorProps> = ({
  selectedPositions,
  onChange,
  label
}) => {
  const { positions } = useData();
  const { isRTL, language } = useLanguage();
  const [showDropdown, setShowDropdown] = useState(false);

  const getChipColor = (color: string) => {
    switch (color) {
      case 'red':
        return 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30';
      case 'yellow':
        return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30';
      case 'blue':
        return 'bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30';
      case 'gray':
        return 'bg-gray-500/20 text-gray-600 dark:text-gray-400 border-gray-500/30';
      default:
        return 'bg-muted text-foreground border-border';
    }
  };

  const handleAddPosition = (position: PositionChip) => {
    const exists = selectedPositions.some(p => p.code === position.code);
    if (!exists) {
      onChange([...selectedPositions, { ...position }]);
    }
    setShowDropdown(false);
  };

  const handleRemovePosition = (code: string) => {
    onChange(selectedPositions.filter(p => p.code !== code));
  };

  const handleMinuteRangeChange = (code: string, minuteRange: string) => {
    onChange(
      selectedPositions.map(p =>
        p.code === code ? { ...p, minuteRange } : p
      )
    );
  };

  const availablePositions = positions.filter(
    p => !selectedPositions.some(sp => sp.code === p.code)
  );

  return (
    <div className="space-y-3" dir={isRTL ? 'rtl' : 'ltr'}>
      {label && (
        <label className="text-sm text-foreground font-medium">{label}</label>
      )}
      
      {/* Selected positions as chips */}
      <div className="flex flex-wrap gap-2">
        {selectedPositions.map((position) => (
          <div
            key={position.code}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all
                       duration-200 ${getChipColor(position.color)} animate-fade-in`}
          >
            <span className="font-medium">
              {language === 'he' ? position.labelHe : position.label}
            </span>
            {position.minuteRange && (
              <span className="text-xs opacity-75" dir="ltr">
                ({position.minuteRange})
              </span>
            )}
            <button
              onClick={() => handleRemovePosition(position.code)}
              className="hover:opacity-70 transition-opacity"
              type="button"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        
        {/* Add position button */}
        {availablePositions.length > 0 && (
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="px-4 py-2 rounded-lg border-2 border-dashed border-border
                       text-muted-foreground hover:border-primary hover:text-primary
                       transition-all duration-200"
            type="button"
          >
            + Add Position
          </button>
        )}
      </div>
      
      {/* Dropdown for available positions */}
      {showDropdown && availablePositions.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 p-3 rounded-xl bg-secondary border border-border animate-fade-in">
          {availablePositions.map((position) => (
            <button
              key={position.code}
              onClick={() => handleAddPosition(position)}
              className={`px-3 py-2 rounded-lg border text-sm font-medium
                         transition-all duration-200 hover:scale-105
                         ${getChipColor(position.color)}`}
              type="button"
            >
              {language === 'he' ? position.labelHe : position.label}
            </button>
          ))}
        </div>
      )}
      
      {/* Minute range inputs for selected positions */}
      {selectedPositions.length > 1 && (
        <div className="space-y-2 p-3 rounded-xl bg-secondary/50 border border-border">
          <p className="text-xs text-muted-foreground">
            {isRTL ? 'הוסף טווחי זמן (אופציונלי)' : 'Add minute ranges (optional)'}
          </p>
          {selectedPositions.map((position) => (
            <div key={position.code} className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${getChipColor(position.color)}`}>
                {language === 'he' ? position.labelHe : position.label}
              </span>
              <input
                type="text"
                value={position.minuteRange || ''}
                onChange={(e) => handleMinuteRangeChange(position.code, e.target.value)}
                placeholder={isRTL ? "1-45" : "1-45"}
                className="flex-1 px-2 py-1 rounded bg-input border border-border text-sm
                           text-foreground focus:border-primary focus:outline-none"
                dir="ltr"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
