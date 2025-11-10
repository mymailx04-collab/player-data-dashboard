import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { useData } from '../../lib/DataContext';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { VideoUpload, VideoItem } from '../VideoUpload';
import { Play, Calendar, MapPin, Trophy } from 'lucide-react';
import { Label } from '../ui/label';

export const MatchDetails: React.FC = () => {
  const { t, isRTL, language } = useLanguage();
  const { matches, currentSeason } = useData();
  
  // Get selected match ID from session storage or default to first match
  const [selectedMatchId, setSelectedMatchId] = useState<string>(() => {
    const stored = sessionStorage.getItem('or-benda-selected-match-id');
    return stored || (matches.length > 0 ? matches[0].id : '');
  });
  
  const [videos, setVideos] = useState<VideoItem[]>([]);

  // Save selected match to session storage
  useEffect(() => {
    if (selectedMatchId) {
      sessionStorage.setItem('or-benda-selected-match-id', selectedMatchId);
    }
  }, [selectedMatchId]);

  // Update selected match if it doesn't exist in current matches
  useEffect(() => {
    if (matches.length > 0 && !matches.find(m => m.id === selectedMatchId)) {
      setSelectedMatchId(matches[0].id);
    }
  }, [matches, selectedMatchId]);

  const selectedMatch = matches.find(m => m.id === selectedMatchId);

  if (!selectedMatch) {
    return (
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <h1 className="text-foreground">{t.matchDetailsTitle}</h1>
        <Card className="p-8 rounded-[20px] text-center bg-card border border-border">
          <p className="text-muted-foreground">{t.messages.noMatches}</p>
        </Card>
      </div>
    );
  }

  const getResultBadge = (result: string) => {
    const config = {
      win: { bg: 'bg-green-500/20', text: 'text-green-600 dark:text-green-400', label: t.result.win },
      draw: { bg: 'bg-yellow-500/20', text: 'text-yellow-700 dark:text-yellow-400', label: t.result.draw },
      loss: { bg: 'bg-red-500/20', text: 'text-red-600 dark:text-red-400', label: t.result.loss }
    };
    return config[result as keyof typeof config];
  };

  const resultConfig = getResultBadge(selectedMatch.result);

  // Format match option for dropdown
  const formatMatchOption = (match: typeof selectedMatch) => {
    const date = new Date(match.date).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US', { 
      month: '2-digit', 
      day: '2-digit', 
      year: 'numeric' 
    });
    const result = match.result === 'win' ? 'W' : match.result === 'draw' ? 'D' : 'L';
    return `${date} — vs ${match.opponent} — ${match.type} — ${result} ${match.finalScore}`;
  };

  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h1 className="text-foreground text-xl sm:text-2xl">{t.matchDetailsTitle}</h1>
        
        {/* Match Selector Dropdown */}
        {matches.length > 1 && (
          <div className="w-full sm:max-w-md">
            <Label className="text-foreground mb-2 block text-sm">
              {language === 'en' && 'Select Match'}
              {language === 'he' && 'בחר משחק'}
              {language === 'pt' && 'Selecionar Partida'}
              {language === 'es' && 'Seleccionar Partido'}
            </Label>
            <Select value={selectedMatchId} onValueChange={setSelectedMatchId}>
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-background border-border">
                {matches.map((match) => (
                  <SelectItem key={match.id} value={match.id} className="text-foreground">
                    {formatMatchOption(match)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Match Header */}
      <Card className="p-4 sm:p-6 rounded-[20px] bg-card border border-border transition-all duration-300 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-foreground">{selectedMatch.opponent}</h2>
              {(() => {
                const club = currentSeason?.clubs.find(c => c.id === selectedMatch.clubId);
                if (club) {
                  return (
                    <Badge 
                      className="rounded-full border" 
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
                }
                return null;
              })()}
              <Badge variant="outline" className="rounded-full border-border">
                {selectedMatch.homeAway === 'home' ? t.home : t.away}
              </Badge>
              <Badge className={`rounded-full ${resultConfig.bg} ${resultConfig.text} border border-border`}>
                {resultConfig.label}
              </Badge>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm sm:text-base text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span dir="ltr">{new Date(selectedMatch.date).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span>{selectedMatch.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{selectedMatch.homeAway === 'home' ? t.home : t.away}</span>
              </div>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-muted-foreground text-sm mb-2">{t.columns.finalScore}</p>
            <p className="text-foreground text-2xl sm:text-3xl" dir="ltr">{selectedMatch.finalScore}</p>
          </div>
        </div>

        {/* KPI Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-border">
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.minutes}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.minutes}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.goals}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.goals}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.assists}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.assists}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.recoveries}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.recoveries}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.turnovers}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.turnovers}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.rating}</p>
            <Badge className="bg-primary text-primary-foreground px-4 py-1" dir="ltr">
              {selectedMatch.rating.toFixed(1)}
            </Badge>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.columns.involvementPct}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.involvement.toFixed(0)}%</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground mb-1">{t.kpis.netPossessionImpact}</p>
            <p className="text-foreground" dir="ltr">{selectedMatch.netPossessionImpact > 0 ? '+' : ''}{selectedMatch.netPossessionImpact}</p>
          </div>
        </div>
      </Card>

      {/* Tabs Section */}
      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="w-full grid grid-cols-2 sm:grid-cols-4 rounded-[20px] p-1 bg-secondary">
          <TabsTrigger value="timeline" className="rounded-xl">
            {t.tabs.timeline}
          </TabsTrigger>
          <TabsTrigger value="notes" className="rounded-xl">
            {t.tabs.notes}
          </TabsTrigger>
          <TabsTrigger value="video" className="rounded-xl">
            {t.tabs.videoHighlights}
          </TabsTrigger>
          <TabsTrigger value="analysis" className="rounded-xl">
            {t.tabs.analysis}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="mt-6">
          <Card className="p-6 rounded-[20px] bg-card border border-border">
            <h3 className="text-foreground mb-4">{t.tabs.timeline}</h3>
            <div className="space-y-4">
              {/* Timeline items */}
              <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <div className="w-0.5 h-full bg-border mt-2" />
                </div>
                <div className="pb-8">
                  <p className="text-foreground">23' - {isRTL ? 'שער!' : 'Goal!'}</p>
                  <p className="text-muted-foreground mt-1">
                    {isRTL ? 'סיים מבפנים הקופסה אחרי כדור של חברו לקבוצה' : 'Finished inside the box after a through ball'}
                  </p>
                </div>
              </div>

              <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <div className="w-0.5 h-full bg-border mt-2" />
                </div>
                <div className="pb-8">
                  <p className="text-foreground">45' - {isRTL ? 'בישול' : 'Assist'}</p>
                  <p className="text-muted-foreground mt-1">
                    {isRTL ? 'מסירה מדויקת לפינה הרחוקה' : 'Precise through ball to the far post'}
                  </p>
                </div>
              </div>

              <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div>
                  <p className="text-foreground">90' - {isRTL ? 'סיום משחק' : 'Full Time'}</p>
                  <p className="text-muted-foreground mt-1">
                    {isRTL ? 'ביצועים מצוינים במשך כל המשחק' : 'Excellent performance throughout the match'}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="mt-6">
          <Card className="p-6 rounded-[20px] bg-card border border-border">
            <h3 className="text-foreground mb-4">{t.tabs.notes}</h3>
            <div className="space-y-4">
              <div>
                <label className="text-foreground mb-2 block">{t.formLabels.matchNotes}</label>
                <Textarea 
                  className="rounded-xl min-h-[120px] bg-input border-border" 
                  defaultValue={selectedMatch.notes}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>
              <div>
                <label className="text-foreground mb-2 block">{isRTL ? 'הערות מאמן' : 'Coach Comments'}</label>
                <Textarea 
                  className="rounded-xl min-h-[120px] bg-input border-border"
                  placeholder={isRTL ? 'הוסף הערות מאמן...' : 'Add coach comments...'}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-gold-hover">
                {t.buttons.saveMatchData}
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="video" className="mt-6">
          <Card className="p-6 rounded-[20px] bg-card border border-border">
            <h3 className="text-foreground mb-4">{t.tabs.videoHighlights}</h3>
            <VideoUpload videos={videos} onChange={setVideos} />
            
            {videos.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-4">
                {videos.map((video) => (
                  <div key={video.id} className="bg-secondary rounded-[20px] overflow-hidden">
                    {video.thumbnail ? (
                      <div className="relative aspect-video group cursor-pointer">
                        <img 
                          src={video.thumbnail} 
                          alt={video.label}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                          <Play className="w-16 h-16 text-white mb-2" />
                          {video.label && (
                            <p className="text-white px-4 text-center">{video.label}</p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-video flex flex-col items-center justify-center p-8">
                        <Play className="w-16 h-16 text-muted-foreground mb-4" />
                        <p className="text-muted-foreground text-center">
                          {video.label || (video.type === 'file' ? video.fileName : 'Video')}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="mt-6">
          <Card className="p-6 rounded-[20px] bg-card border border-border">
            <h3 className="text-foreground mb-4">{t.tabs.analysis}</h3>
            <p className="text-muted-foreground">
              {isRTL 
                ? 'פריטי אנליזה ותרגילים המקושרים למשחק זה יופיעו כאן. עבור לעמוד "אנליזה ותרגילים" להוספת פריטים חדשים.'
                : 'Analysis items and drills linked to this match will appear here. Go to "Analysis & Drills" page to add new items.'
              }
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
