import React, { useState } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { useData } from '../../lib/DataContext';
import { KPICard } from '../KPICard';
import { InvolvementKPICard } from '../InvolvementKPICard';
import { PlayerProfile } from '../PlayerProfile';
import { SeasonSelector } from '../SeasonSelector';
import { ClubSelector } from '../ClubSelector';
import { EditModeToggle } from '../EditModeToggle';
import { FilterBar } from '../FilterBar';
import { SeasonComparison } from '../SeasonComparison';
import { calculateSeasonStats } from '../../lib/mockData';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Trophy, Target, Clock, TrendingUp, Activity, Shield, Repeat, Award, BarChart3 } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { t, isRTL, language } = useLanguage();
  const { matches, currentSeason, currentClub, editMode } = useData();
  const [competitionFilter, setCompetitionFilter] = useState('All');
  const [positionFilter, setPositionFilter] = useState('All');
  const [homeAwayFilter, setHomeAwayFilter] = useState('All');

  // Apply filters
  const filteredMatches = matches.filter(match => {
    const competitionMatch = competitionFilter === 'All' || match.type === competitionFilter;
    const positionMatch = positionFilter === 'All' || match.positions.some(p => p.code === positionFilter);
    const homeAwayMatch = homeAwayFilter === 'All' || 
      (homeAwayFilter === 'Home' && match.homeAway === 'home') ||
      (homeAwayFilter === 'Away' && match.homeAway === 'away');
    
    return competitionMatch && positionMatch && homeAwayMatch;
  });

  const stats = calculateSeasonStats(filteredMatches);

  // Involvement percentage is now calculated as season average in InvolvementKPICard

  const performanceData = filteredMatches.map(match => ({
    date: match.date,
    rating: match.rating,
    involvement: match.involvement,
    goals: match.goals,
    assists: match.assists
  })).reverse();

  const accentColor = currentClub?.accentColor || '#FDD835';

  return (
    <div className="space-y-6">
      {/* Header with Season/Club Selectors and Edit Mode Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <SeasonSelector />
          <ClubSelector />
        </div>
        <EditModeToggle />
      </div>

      {/* Edit Mode Indicator */}
      {editMode && (
        <Card className="bg-primary border-primary rounded-[16px] p-4">
          <p className="text-primary-foreground text-center">
            {isRTL 
              ? '🔧 מצב עריכה פעיל - כל הרכיבים ניתנים לעריכה'
              : '🔧 Edit Mode Active - All components are editable'
            }
          </p>
        </Card>
      )}

      {/* Player Profile Section */}
      <PlayerProfile />

      {/* Tabs for Overview and Comparison */}
      <Tabs defaultValue="overview" dir={isRTL ? 'rtl' : 'ltr'}>
        <TabsList className="bg-primary border border-primary">
          <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground">
            {isRTL ? 'סקירה כללית' : 'Overview'}
          </TabsTrigger>
          <TabsTrigger value="comparison" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground">
            <BarChart3 className="h-4 w-4 mr-2" />
            {t.seasonComparison}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Filter Section */}
          <Card className="bg-card border border-border rounded-[20px] p-6">
            <h3 className="text-foreground mb-4">
              {isRTL ? 'סינון נתונים' : 'Filter Data'}
            </h3>
            <FilterBar
              competitionFilter={competitionFilter}
              setCompetitionFilter={setCompetitionFilter}
              positionFilter={positionFilter}
              setPositionFilter={setPositionFilter}
              homeAwayFilter={homeAwayFilter}
              setHomeAwayFilter={setHomeAwayFilter}
            />
          </Card>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" dir={isRTL ? 'rtl' : 'ltr'}>
            <KPICard
              label={t.kpis.minutesPlayed}
              value={stats.minutesPlayed.toString()}
              icon={<Clock className="w-5 h-5" />}
              tooltip={t.tooltips.minutesPlayed}
              delay={0}
            />
            <KPICard
              label={t.kpis.goals}
              value={stats.goals.toString()}
              icon={<Trophy className="w-5 h-5" />}
              tooltip={t.tooltips.goals}
              delay={100}
            />
            <KPICard
              label={t.kpis.assists}
              value={stats.assists.toString()}
              icon={<Target className="w-5 h-5" />}
              tooltip={t.tooltips.assists}
              delay={200}
            />
            <KPICard
              label={t.kpis.goalsAssistsPer90}
              value={stats.goalsAssistsPer90}
              icon={<TrendingUp className="w-5 h-5" />}
              tooltip={t.tooltips.goalsAssistsPer90}
              delay={300}
            />
            <KPICard
              label={t.kpis.recoveries}
              value={stats.recoveries.toString()}
              icon={<Shield className="w-5 h-5" />}
              tooltip={t.tooltips.recoveries}
              delay={400}
            />
            <KPICard
              label={t.kpis.turnoversPer90}
              value={stats.turnoversPer90}
              icon={<Repeat className="w-5 h-5" />}
              tooltip={t.tooltips.turnoversPer90}
              delay={500}
            />
            <KPICard
              label={t.kpis.avgRating}
              value={stats.avgRating}
              icon={<Award className="w-5 h-5" />}
              tooltip={t.tooltips.avgRating}
              delay={600}
            />
            <InvolvementKPICard
              matches={filteredMatches}
              delay={700}
            />
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Goals & Assists Chart */}
            <Card className="bg-card border border-border rounded-[20px] p-6">
              <h3 className="text-foreground mb-4">
                {t.charts.goalsAssists}
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#999" 
                    tick={{ fill: '#999', fontSize: 12 }}
                  />
                  <YAxis stroke="#999" tick={{ fill: '#999' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="goals" fill="#4CAF50" name={t.kpis.goals} />
                  <Bar dataKey="assists" fill={accentColor} name={t.kpis.assists} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Rating Trend Chart */}
            <Card className="bg-card border border-border rounded-[20px] p-6">
              <h3 className="text-foreground mb-4">
                {t.charts.performanceTrend}
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#999"
                    tick={{ fill: '#999', fontSize: 12 }}
                  />
                  <YAxis domain={[0, 10]} stroke="#999" tick={{ fill: '#999' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="rating" 
                    stroke={accentColor} 
                    strokeWidth={2}
                    name={t.charts.rating}
                    dot={{ fill: accentColor, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Season Summary */}
          <Card className="bg-card border border-border rounded-[20px] p-6">
            <h3 className="text-foreground mb-4">
              {isRTL ? 'סיכום עונה' : 'Season Summary'}
            </h3>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="text-center p-4 bg-secondary/30 rounded-[12px]">
                <div className="text-2xl font-bold" style={{ color: accentColor }}>
                  {filteredMatches.length}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t.totalGames}
                </div>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-[12px]">
                <div className="text-2xl font-bold" style={{ color: accentColor }}>
                  {filteredMatches.filter(m => m.result === 'win').length}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t.result.win}
                </div>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-[12px]">
                <div className="text-2xl font-bold" style={{ color: accentColor }}>
                  {filteredMatches.filter(m => m.result === 'draw').length}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t.result.draw}
                </div>
              </div>
              <div className="text-center p-4 bg-secondary/30 rounded-[12px]">
                <div className="text-2xl font-bold" style={{ color: accentColor }}>
                  {filteredMatches.filter(m => m.result === 'loss').length}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t.result.loss}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="comparison">
          <SeasonComparison />
        </TabsContent>
      </Tabs>
    </div>
  );
};
