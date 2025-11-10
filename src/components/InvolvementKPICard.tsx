import React, { useState } from 'react';
import { Card } from './ui/card';
import { useLanguage } from '../lib/LanguageContext';
import { Target } from 'lucide-react';
import { Match } from '../lib/mockData';

interface InvolvementKPICardProps {
  matches: Match[];
  delay?: number;
}

export const InvolvementKPICard: React.FC<InvolvementKPICardProps> = ({
  matches,
  delay = 0
}) => {
  const { t, isRTL } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  
  // Calculate season average Goal Involvement %
  // NEW LOGIC: Only include matches where team scored (teamGoalsWhileOnPitch > 0)
  const matchesWithMinutes = matches.filter(m => m.minutes > 0);
  
  // Calculate involvement percentages only for matches where team scored
  const involvementData = matchesWithMinutes
    .filter(match => match.teamGoalsWhileOnPitch > 0)
    .map(match => {
      // GI_i = ((goals + assists + otherInvolvements) / teamGoalsWhileOnPitch) × 100
      // playerInvolvements already includes goals + assists + other involvements
      return (match.playerInvolvements / match.teamGoalsWhileOnPitch) * 100;
    });
  
  // Calculate season average (only from matches where team scored)
  const seasonAverage = involvementData.length > 0
    ? involvementData.reduce((sum, val) => sum + val, 0) / involvementData.length
    : 0;
  
  const validPercentage = isNaN(seasonAverage) ? 0 : seasonAverage;
  const matchCount = involvementData.length; // Count only matches where team scored
  
  // Color based on thresholds
  const getColor = (percentage: number) => {
    if (percentage >= 70) return '#4CAF50'; // Green
    if (percentage >= 40) return '#FDD835'; // Yellow
    return '#E53935'; // Red
  };
  
  const color = getColor(validPercentage);
  const colorClass = validPercentage >= 70 
    ? 'text-[#4CAF50]' 
    : validPercentage >= 40 
    ? 'text-primary' 
    : 'text-[#E53935]';

  return (
    <Card 
      className="relative overflow-hidden rounded-[20px] bg-card border border-border 
                 transition-all duration-300 hover:scale-[1.03] cursor-pointer animate-fade-in
                 shadow-lg dark:shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
      style={{ 
        animationDelay: `${delay}ms`,
        boxShadow: isHovered 
          ? `0 4px 20px rgba(253,216,53,0.2), 0 0 10px ${color}66` 
          : undefined
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Colored accent line */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{
          background: `linear-gradient(to bottom, ${color}, transparent)`
        }}
      />
      
      <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
        {/* Header with icon and title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`text-xl ${colorClass}`} style={{
              filter: isHovered ? `drop-shadow(0 0 8px ${color}99)` : 'none'
            }}>
              <Target className="w-5 h-5" />
            </div>
            <p className="text-muted-foreground text-sm uppercase tracking-wide">
              {t.kpis.involvement}
            </p>
          </div>
        </div>
        
        {/* Main label - bold and prominent */}
        <div className="space-y-1">
          <p className="text-foreground uppercase tracking-wide text-sm sm:text-base" style={{
            fontWeight: 700
          }}>
            {t.kpis.involvement}
          </p>
          
          {/* Main percentage display */}
          <div className={`${colorClass} tracking-tight text-2xl sm:text-3xl`} style={{
            fontWeight: 600
          }}>
            {matchCount > 0 ? `${validPercentage.toFixed(1)}%` : '—'}
          </div>
        </div>
        
        {/* Season Average subtitle */}
        {matchCount > 0 ? (
          <div className="space-y-1 pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground">
              {t.involvementCard.seasonAverage}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.involvementCard.basedOnMatches} {matchCount} {t.involvementCard.matchesWithTeamGoals}
            </p>
          </div>
        ) : (
          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground italic">
              {t.involvementCard.noTeamGoalsData}
            </p>
          </div>
        )}
        
        {/* Tooltip hint */}
        <p className="text-xs text-muted-foreground italic pt-2 border-t border-border">
          {t.involvementCard.includesOnlyTeamGoals}
        </p>
      </div>
    </Card>
  );
};
