import React, { useState } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { useData } from '../../lib/DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Filter, Download, Video, Edit, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { InfoTooltip } from '../InfoTooltip';
import { SeasonSelector } from '../SeasonSelector';
import { ClubSelector } from '../ClubSelector';
import { EditModeToggle } from '../EditModeToggle';
import { MatchEditor } from '../MatchEditor';
import { getInvolvementColor, Match } from '../../lib/mockData';

export const MatchLog: React.FC = () => {
  const { t, isRTL, language } = useLanguage();
  const { matches, editMode, deleteMatch, currentClub, currentSeason } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const accentColor = currentClub?.accentColor || '#FDD835';

  const filteredMatches = matches.filter(match =>
    match.opponent.toLowerCase().includes(searchTerm.toLowerCase()) ||
    match.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getResultColor = (result: string) => {
    switch (result) {
      case 'win': return 'bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30';
      case 'draw': return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30';
      case 'loss': return 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30';
      default: return '';
    }
  };

  const getPositionChipColor = (color: string) => {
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

  const handleDeleteMatch = (matchId: string) => {
    if (window.confirm(isRTL ? 'האם אתה בטוח שברצונך למחוק משחק זה?' : 'Are you sure you want to delete this match?')) {
      deleteMatch(matchId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Season/Club Selectors */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <SeasonSelector />
          <ClubSelector />
        </div>
        <EditModeToggle />
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4" dir={isRTL ? 'rtl' : 'ltr'}>
        <h1 className="text-foreground text-xl sm:text-2xl">{t.matchLogTitle}</h1>
        
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground`} />
            <Input
              type="text"
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`${isRTL ? 'pr-10' : 'pl-10'} w-full sm:w-64 bg-input border-border`}
              dir={isRTL ? 'rtl' : 'ltr'}
            />
          </div>
          <Button variant="outline" className="gap-2 border-border shrink-0">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">{t.export}</span>
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <Card className="bg-card border border-border rounded-[16px] p-4">
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: accentColor }}>
              {matches.length}
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {t.totalGames}
            </div>
          </div>
        </Card>
        <Card className="bg-card border border-border rounded-[16px] p-4">
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: accentColor }}>
              {matches.reduce((sum, m) => sum + m.goals, 0)}
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {t.kpis.goals}
            </div>
          </div>
        </Card>
        <Card className="bg-card border border-border rounded-[16px] p-4">
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: accentColor }}>
              {matches.reduce((sum, m) => sum + m.assists, 0)}
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {t.kpis.assists}
            </div>
          </div>
        </Card>
      </div>

      {/* Filters - kept for backward compatibility but hidden */}
      <div className="hidden items-center gap-3 flex-wrap" dir={isRTL ? 'rtl' : 'ltr'}>
        <Button 
          variant="outline" 
          className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground 
                     transition-all duration-300 bg-transparent"
        >
          {t.filters.season}
        </Button>
        <Button 
          variant="outline" 
          className="rounded-full border-border text-muted-foreground hover:border-primary 
                     hover:text-primary transition-all duration-300 bg-transparent"
        >
          {t.filters.allCompetitions}
        </Button>
        <Button 
          variant="outline" 
          className="rounded-full border-border text-muted-foreground hover:border-primary 
                     hover:text-primary transition-all duration-300 bg-transparent"
        >
          {isRTL ? 'הכל' : 'All Home/Away'}
        </Button>
      </div>

      {/* Table */}
      <Card className="overflow-hidden rounded-[20px] bg-card border border-border shadow-lg dark:shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
        <div className="overflow-x-auto">
          <table className="w-full" dir={isRTL ? 'rtl' : 'ltr'}>
            <thead className="bg-secondary/50 border-b border-border">
              <tr>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.date}
                    <InfoTooltip content={t.tooltips.dateColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.club}
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center justify-center gap-2">
                    {t.columns.minutesPlayed}
                    <InfoTooltip content={t.tooltips.minutesPlayedColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.opponent}
                    <InfoTooltip content={t.tooltips.opponentColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.homeAway}
                    <InfoTooltip content={t.tooltips.homeAwayColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.result}
                    <InfoTooltip content={t.tooltips.resultColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.positions}
                    <InfoTooltip content={t.tooltips.positionsColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center justify-center gap-2">
                    {t.columns.goals}
                    <InfoTooltip content={t.tooltips.goalsColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center justify-center gap-2">
                    {t.columns.assists}
                    <InfoTooltip content={t.tooltips.assistsColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center justify-center gap-2">
                    {t.columns.rating}
                    <InfoTooltip content={t.tooltips.ratingColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center justify-center gap-2">
                    {t.columns.involvementPct}
                    <InfoTooltip content={t.tooltips.involvementColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-${isRTL ? 'right' : 'left'} text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center gap-2">
                    {t.columns.notes}
                    <InfoTooltip content={t.tooltips.notesColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  <div className="flex items-center justify-center gap-2">
                    {t.columns.video}
                    <InfoTooltip content={t.tooltips.videoColumn} />
                  </div>
                </th>
                <th className={`px-4 py-3 text-center text-primary text-xs uppercase tracking-wide`}>
                  {isRTL ? 'פעולות' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredMatches.map((match, index) => {
                return (
                  <tr
                    key={match.id}
                    className="border-b border-border hover:bg-secondary/50 
                             transition-colors duration-200"
                  >
                    <td className="px-4 py-4 text-foreground" dir="ltr">
                      {new Date(match.date).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}
                    </td>
                    <td className="px-4 py-4">
                      {(() => {
                        const club = currentSeason?.clubs.find(c => c.id === match.clubId);
                        if (!club) return <span className="text-muted-foreground">-</span>;
                        return (
                          <Badge 
                            className="border" 
                            style={{
                              backgroundColor: `${club.accentColor}22`,
                              color: club.accentColor,
                              borderColor: `${club.accentColor}55`
                            }}
                          >
                            <div className="flex items-center gap-1.5">
                              <div 
                                className="w-2 h-2 rounded-full" 
                                style={{ backgroundColor: club.accentColor }}
                              />
                              {club.name}
                            </div>
                          </Badge>
                        );
                      })()}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-foreground font-bold" dir="ltr">{match.minutes}'</span>
                    </td>
                    <td className="px-4 py-4 text-foreground font-medium">
                      {match.opponent}
                    </td>
                  <td className="px-4 py-4">
                    <Badge variant="outline" className="border-border">
                      {match.homeAway === 'home' ? t.home : t.away}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-foreground font-medium" dir="ltr">{match.finalScore}</span>
                      <Badge className={`w-fit ${getResultColor(match.result)} border`}>
                        {t.result[match.result]}
                      </Badge>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {match.positions?.map((pos, idx) => (
                        <Badge 
                          key={idx}
                          className={`text-xs ${getPositionChipColor(pos.color)} border`}
                        >
                          {language === 'he' ? pos.labelHe : pos.label}
                          {pos.minuteRange && (
                            <span className="ml-1 opacity-75" dir="ltr">
                              ({pos.minuteRange})
                            </span>
                          )}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center text-foreground font-bold" dir="ltr">
                    {match.goals}
                  </td>
                  <td className="px-4 py-4 text-center text-foreground font-bold" dir="ltr">
                    {match.assists}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Badge className="bg-primary text-primary-foreground border border-primary" dir="ltr">
                      {match.rating.toFixed(1)}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Badge 
                      className="border"
                      style={{
                        backgroundColor: `${getInvolvementColor(match.involvement)}22`,
                        color: getInvolvementColor(match.involvement),
                        borderColor: `${getInvolvementColor(match.involvement)}55`
                      }}
                      dir="ltr"
                    >
                      {match.involvement.toFixed(0)}%
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground text-sm max-w-xs truncate">
                    {match.notes}
                  </td>
                  <td className="px-4 py-4 text-center">
                    {match.hasVideo && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-primary hover:text-primary"
                      >
                        <Video className="w-4 h-4" />
                      </Button>
                    )}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingMatch(match)}
                        className="text-primary hover:text-primary"
                        title={isRTL ? 'ערוך משחק' : 'Edit match'}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      {editMode && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteMatch(match.id)}
                          className="text-destructive hover:text-destructive"
                          title={isRTL ? 'מחק משחק' : 'Delete match'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {filteredMatches.length === 0 && (
        <Card className="p-8 text-center rounded-[20px] bg-card border border-border">
          <p className="text-muted-foreground">{t.messages.noMatches}</p>
        </Card>
      )}

      {/* Match Editor */}
      {editingMatch && (
        <MatchEditor
          match={editingMatch}
          isOpen={!!editingMatch}
          onClose={() => setEditingMatch(null)}
        />
      )}
    </div>
  );
};
