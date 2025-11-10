import React, { useState } from 'react';
import { useData } from '../lib/DataContext';
import { useLanguage } from '../lib/LanguageContext';
import { getTranslation } from '../lib/translations';
import { calculateSeasonStats } from '../lib/mockData';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const SeasonComparison: React.FC = () => {
  const { seasons } = useData();
  const { language, isRTL } = useLanguage();
  const [selectedSeasons, setSelectedSeasons] = useState<string[]>([]);

  const toggleSeason = (seasonId: string) => {
    setSelectedSeasons(prev => 
      prev.includes(seasonId) 
        ? prev.filter(id => id !== seasonId)
        : [...prev, seasonId]
    );
  };

  // Prepare comparison data
  const comparisonData = selectedSeasons.map(seasonId => {
    const season = seasons.find(s => s.id === seasonId);
    if (!season) return null;

    const allMatches = season.clubs.flatMap(c => c.matches);
    const stats = calculateSeasonStats(allMatches);

    return {
      season: season.name,
      matches: allMatches.length,
      goals: parseInt(stats.goals.toString()),
      assists: parseInt(stats.assists.toString()),
      avgRating: parseFloat(stats.avgRating),
      involvement: parseFloat(stats.involvement)
    };
  }).filter(Boolean);

  return (
    <div className="space-y-6">
      <Card className="bg-card border border-border rounded-[20px] p-6">
        <h3 className="text-foreground mb-4">
          {getTranslation(language, 'seasonComparison')}
        </h3>

        {/* Season Selection */}
        <div className="flex flex-wrap gap-4 mb-6">
          {seasons.map(season => (
            <div key={season.id} className="flex items-center space-x-2">
              <Checkbox
                id={`season-${season.id}`}
                checked={selectedSeasons.includes(season.id)}
                onCheckedChange={() => toggleSeason(season.id)}
              />
              <Label 
                htmlFor={`season-${season.id}`}
                className="text-sm cursor-pointer"
              >
                {season.name}
              </Label>
            </div>
          ))}
        </div>

        {/* Comparison Stats */}
        {comparisonData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Goals & Assists */}
            <div className="bg-secondary/30 rounded-[16px] p-4">
              <h4 className="text-sm text-muted-foreground mb-4">
                {getTranslation(language, 'charts.goalsAssists')}
              </h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="season" stroke="#999" />
                  <YAxis stroke="#999" />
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
                    dataKey="goals" 
                    stroke="#4CAF50" 
                    strokeWidth={2}
                    name={getTranslation(language, 'kpis.goals')}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="assists" 
                    stroke="var(--primary)" 
                    strokeWidth={2}
                    name={getTranslation(language, 'kpis.assists')}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Average Rating */}
            <div className="bg-secondary/30 rounded-[16px] p-4">
              <h4 className="text-sm text-muted-foreground mb-4">
                {getTranslation(language, 'charts.rating')}
              </h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="season" stroke="#999" />
                  <YAxis domain={[0, 10]} stroke="#999" />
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
                    dataKey="avgRating" 
                    stroke="#2196F3" 
                    strokeWidth={2}
                    name={getTranslation(language, 'kpis.avgRating')}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Involvement % */}
            <div className="bg-secondary/30 rounded-[16px] p-4">
              <h4 className="text-sm text-muted-foreground mb-4">
                {getTranslation(language, 'charts.involvementPercent')}
              </h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="season" stroke="#999" />
                  <YAxis domain={[0, 100]} stroke="#999" />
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
                    dataKey="involvement" 
                    stroke="#FF9800" 
                    strokeWidth={2}
                    name={getTranslation(language, 'kpis.involvement')}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Stats Table */}
            <div className="bg-secondary/30 rounded-[16px] p-4">
              <h4 className="text-sm text-muted-foreground mb-4">
                {getTranslation(language, 'seasonComparison')}
              </h4>
              <div className="space-y-2">
                {comparisonData.map((data, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-border/30 last:border-0">
                    <span className="font-medium">{data?.season}</span>
                    <span className="text-sm text-muted-foreground">
                      {data?.matches} {getTranslation(language, 'playerProfile.matches')} | 
                      {' '}{data?.goals}G + {data?.assists}A
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {comparisonData.length === 0 && (
          <div className="text-center text-muted-foreground py-8">
            {isRTL ? 'בחר לפחות עונה אחת להשוואה' : 'Select at least one season to compare'}
          </div>
        )}
      </Card>
    </div>
  );
};
