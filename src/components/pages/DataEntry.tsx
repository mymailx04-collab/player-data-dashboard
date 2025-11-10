import React, { useState } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { useData } from '../../lib/DataContext';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { RatingSelector } from '../RatingSelector';
import { PositionChipSelector } from '../PositionChipSelector';
import { InfoTooltip } from '../InfoTooltip';
import { VideoUpload, VideoItem } from '../VideoUpload';
import { toast } from 'sonner@2.0.3';
import { Plus, Save, X } from 'lucide-react';
import { PositionChip, calculateInvolvementPercentage } from '../../lib/mockData';

interface DataEntryProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const DataEntry: React.FC<DataEntryProps> = ({ isOpen: externalIsOpen, onClose: externalOnClose }) => {
  const { t, isRTL } = useLanguage();
  const { addMatch, addTeam, teams, currentSeason, currentClubId, setCurrentClubId, addClub } = useData();
  
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [showAddClub, setShowAddClub] = useState(false);
  
  // Use external state if provided, otherwise use internal
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen = externalOnClose ? () => externalOnClose() : setInternalIsOpen;
  const [newTeamName, setNewTeamName] = useState('');
  const [newClubData, setNewClubData] = useState({
    name: '',
    accentColor: '#FDD835',
    periodFrom: '',
    periodTo: ''
  });

  const [formData, setFormData] = useState({
    clubId: currentClubId || '',
    date: '',
    competitionType: 'League',
    homeAway: 'home' as 'home' | 'away',
    opponent: '',
    finalScore: '',
    result: '' as 'win' | 'draw' | 'loss' | '',
    minutes: 0,
    onMinute: 0,
    offMinute: 90,
    positions: [] as PositionChip[],
    goals: 0,
    assists: 0,
    teamGoalsWhileOnPitch: 0,
    playerInvolvements: 0,
    recoveries: 0,
    turnovers: 0,
    rating: 0,
    notes: '',
    videoUrl: '',
    videos: [] as VideoItem[]
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-calculate player involvements when goals or assists change
    if (field === 'goals' || field === 'assists') {
      const goals = field === 'goals' ? value : formData.goals;
      const assists = field === 'assists' ? value : formData.assists;
      setFormData(prev => ({ ...prev, playerInvolvements: goals + assists }));
    }
  };

  const handlePositiveNumberInput = (field: string, value: string) => {
    const num = parseInt(value) || 0;
    if (num >= 0) {
      handleInputChange(field, num);
    }
  };

  const handleAddNewTeam = () => {
    if (newTeamName.trim()) {
      addTeam(newTeamName);
      setFormData(prev => ({ ...prev, opponent: newTeamName.trim() }));
      setNewTeamName('');
      setShowAddTeam(false);
      toast.success(t.messages.teamAdded);
    }
  };

  const handleAddNewClub = () => {
    if (!currentSeason || !newClubData.name.trim()) return;
    
    addClub(currentSeason.id, {
      name: newClubData.name,
      logo: '',
      accentColor: newClubData.accentColor,
      periodFrom: newClubData.periodFrom,
      periodTo: newClubData.periodTo,
      matches: [],
      drills: [],
      analysisItems: []
    });
    
    setNewClubData({
      name: '',
      accentColor: '#FDD835',
      periodFrom: '',
      periodTo: ''
    });
    setShowAddClub(false);
    toast.success(t.messages.clubAdded);
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.clubId) {
      toast.error(t.messages.selectClubFirst);
      return;
    }
    
    if (!formData.date || !formData.opponent || formData.rating === 0 || formData.positions.length === 0) {
      toast.error(t.messages.fillRequired);
      return;
    }

    // Check if match date is within club period
    if (currentSeason) {
      const club = currentSeason.clubs.find(c => c.id === formData.clubId);
      if (club && club.periodFrom && club.periodTo) {
        const matchDate = new Date(formData.date);
        const periodFrom = new Date(club.periodFrom);
        const periodTo = new Date(club.periodTo);
        
        if (matchDate < periodFrom || matchDate > periodTo) {
          toast.warning(t.messages.matchDateOutsideClubPeriod);
        }
      }
    }

    // Calculate result from final score if not manually set
    let result = formData.result;
    if (!result && formData.finalScore) {
      const [homeScore, awayScore] = formData.finalScore.split('-').map(s => parseInt(s.trim()));
      if (!isNaN(homeScore) && !isNaN(awayScore)) {
        const isHome = formData.homeAway === 'home';
        const ourScore = isHome ? homeScore : awayScore;
        const theirScore = isHome ? awayScore : homeScore;
        
        if (ourScore > theirScore) result = 'win';
        else if (ourScore < theirScore) result = 'loss';
        else result = 'draw';
      }
    }

    // Calculate involvement percentage
    const involvementPct = calculateInvolvementPercentage(
      formData.playerInvolvements,
      formData.teamGoalsWhileOnPitch
    );

    const matchData = {
      ...formData,
      result: result || 'draw',
      involvement: involvementPct,
      netPossessionImpact: 0,
      hasVideo: !!formData.videoUrl || formData.videos.length > 0
    };

    addMatch(matchData);
    toast.success(t.messages.matchSaved);
    
    // Reset form
    setFormData({
      clubId: currentClubId || '',
      date: '',
      competitionType: 'League',
      homeAway: 'home',
      opponent: '',
      finalScore: '',
      result: '',
      minutes: 0,
      onMinute: 0,
      offMinute: 90,
      positions: [],
      goals: 0,
      assists: 0,
      teamGoalsWhileOnPitch: 0,
      playerInvolvements: 0,
      recoveries: 0,
      turnovers: 0,
      rating: 0,
      notes: '',
      videoUrl: '',
      videos: []
    });
    
    setIsOpen(false);
  };

  const involvementPct = calculateInvolvementPercentage(
    formData.playerInvolvements,
    formData.teamGoalsWhileOnPitch
  );

  return (
    <>
      {/* Floating Action Button - only show if using internal state */}
      {externalIsOpen === undefined && (
        <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-40">
          <Button
            onClick={() => setInternalIsOpen(true)}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary text-primary-foreground hover:bg-gold-hover
                       shadow-[0_4px_20px_rgba(253,216,53,0.6)] transition-all duration-300
                       hover:scale-110"
          >
            <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </div>
      )}

      {/* Sliding Panel */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/60 z-50 animate-fade-in"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Panel */}
          <div 
            className={`fixed top-0 ${isRTL ? 'left-0' : 'right-0'} h-full w-full sm:max-w-2xl
                       bg-background sm:border-${isRTL ? 'r' : 'l'} border-border z-50
                       shadow-2xl overflow-y-auto animate-slide-in`}
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-foreground text-2xl">{t.dataEntryTitle}</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Club Selector */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>{t.formLabels.club} <span className="text-red-500">*</span></Label>
                  </div>
                  {!showAddClub ? (
                    <select
                      value={formData.clubId}
                      onChange={(e) => {
                        if (e.target.value === '__add_new__') {
                          setShowAddClub(true);
                        } else {
                          handleInputChange('clubId', e.target.value);
                          setCurrentClubId(e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#2A2A2E] border border-[#E0E0E0] dark:border-[#444444]
                                 text-[#111111] dark:text-[#FFFFFF] hover:border-primary focus:border-primary
                                 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">{t.placeholders.selectClub}</option>
                      {currentSeason?.clubs.map(club => (
                        <option key={club.id} value={club.id}>
                          {club.name}
                        </option>
                      ))}
                      <option value="__add_new__">➕ {t.addNewClub}</option>
                    </select>
                  ) : (
                    <Card className="bg-card border border-border p-4 space-y-3">
                      <Input
                        value={newClubData.name}
                        onChange={(e) => setNewClubData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder={t.clubName}
                        className="bg-input border-border"
                      />
                      <div className="flex gap-2">
                        <Input
                          type="color"
                          value={newClubData.accentColor}
                          onChange={(e) => setNewClubData(prev => ({ ...prev, accentColor: e.target.value }))}
                          className="w-20 h-10 bg-input border-border"
                        />
                        <Input
                          value={newClubData.accentColor}
                          onChange={(e) => setNewClubData(prev => ({ ...prev, accentColor: e.target.value }))}
                          className="flex-1 bg-input border-border"
                          placeholder={t.clubColor}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          type="date"
                          value={newClubData.periodFrom}
                          onChange={(e) => setNewClubData(prev => ({ ...prev, periodFrom: e.target.value }))}
                          placeholder={t.periodFrom}
                          className="bg-input border-border"
                        />
                        <Input
                          type="date"
                          value={newClubData.periodTo}
                          onChange={(e) => setNewClubData(prev => ({ ...prev, periodTo: e.target.value }))}
                          placeholder={t.periodTo}
                          className="bg-input border-border"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={handleAddNewClub}
                          className="flex-1 bg-primary text-primary-foreground hover:bg-gold-hover"
                        >
                          {t.addNewClub}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setShowAddClub(false)}
                          className="border-border"
                        >
                          {t.buttons.cancel}
                        </Button>
                      </div>
                    </Card>
                  )}
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>{t.formLabels.date}</Label>
                    <InfoTooltip content={t.tooltips.dateField} />
                  </div>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="bg-input border-border"
                    dir="ltr"
                  />
                </div>

                {/* Competition Type & Home/Away */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.competitionType}</Label>
                      <InfoTooltip content={t.tooltips.competitionType} />
                    </div>
                    <select
                      value={formData.competitionType}
                      onChange={(e) => handleInputChange('competitionType', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border
                                 text-foreground hover:border-primary focus:border-primary
                                 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="League">League</option>
                      <option value="Cup">Cup</option>
                      <option value="European">European</option>
                      <option value="Friendly">Friendly</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.homeAway}</Label>
                      <InfoTooltip content={t.tooltips.homeAway} />
                    </div>
                    <select
                      value={formData.homeAway}
                      onChange={(e) => handleInputChange('homeAway', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border
                                 text-foreground hover:border-primary focus:border-primary
                                 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="home">{t.home}</option>
                      <option value="away">{t.away}</option>
                    </select>
                  </div>
                </div>

                {/* Opponent */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>{t.formLabels.opponent}</Label>
                    <InfoTooltip content={t.tooltips.opponent} />
                  </div>
                  {!showAddTeam ? (
                    <div className="space-y-2">
                      <select
                        value={formData.opponent}
                        onChange={(e) => {
                          if (e.target.value === '__add_new__') {
                            setShowAddTeam(true);
                          } else {
                            handleInputChange('opponent', e.target.value);
                          }
                        }}
                        className="w-full px-4 py-3 rounded-xl bg-input border border-border
                                   text-foreground hover:border-primary focus:border-primary
                                   focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">{t.placeholders.selectTeam}</option>
                        {teams.map(team => (
                          <option key={team} value={team}>{team}</option>
                        ))}
                        <option value="__add_new__">➕ {t.buttons.addNewTeam}</option>
                      </select>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        value={newTeamName}
                        onChange={(e) => setNewTeamName(e.target.value)}
                        placeholder={t.placeholders.newTeamName}
                        className="flex-1 bg-input border-border"
                      />
                      <Button
                        onClick={handleAddNewTeam}
                        className="bg-primary text-primary-foreground hover:bg-gold-hover"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => {
                          setShowAddTeam(false);
                          setNewTeamName('');
                        }}
                        variant="outline"
                        className="border-border"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                {/* Final Score & Result */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.finalScore}</Label>
                      <InfoTooltip content={t.tooltips.finalScore} />
                    </div>
                    <Input
                      type="text"
                      value={formData.finalScore}
                      onChange={(e) => handleInputChange('finalScore', e.target.value)}
                      placeholder={t.placeholders.enterScore}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.result}</Label>
                      <InfoTooltip content={t.tooltips.result} />
                    </div>
                    <select
                      value={formData.result}
                      onChange={(e) => handleInputChange('result', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-input border border-border
                                 text-foreground hover:border-primary focus:border-primary
                                 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">{t.placeholders.selectResult}</option>
                      <option value="win">{t.result.win}</option>
                      <option value="draw">{t.result.draw}</option>
                      <option value="loss">{t.result.loss}</option>
                    </select>
                  </div>
                </div>

                {/* Minutes Played */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.minutesPlayed}</Label>
                      <InfoTooltip content={t.tooltips.minutesPlayed} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      max="120"
                      value={formData.minutes || ''}
                      onChange={(e) => handlePositiveNumberInput('minutes', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.onMinute}</Label>
                      <InfoTooltip content={t.tooltips.onMinute} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      max="120"
                      value={formData.onMinute || ''}
                      onChange={(e) => handlePositiveNumberInput('onMinute', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.offMinute}</Label>
                      <InfoTooltip content={t.tooltips.offMinute} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      max="120"
                      value={formData.offMinute || ''}
                      onChange={(e) => handlePositiveNumberInput('offMinute', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Position Selector */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>{t.formLabels.positions}</Label>
                    <InfoTooltip content={t.tooltips.positions} />
                  </div>
                  <PositionChipSelector
                    selectedPositions={formData.positions}
                    onChange={(positions) => handleInputChange('positions', positions)}
                  />
                </div>

                {/* Rating Selector */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>{t.formLabels.matchRating}</Label>
                    <InfoTooltip content={t.tooltips.matchRating} />
                  </div>
                  <RatingSelector
                    value={formData.rating}
                    onChange={(rating) => handleInputChange('rating', rating)}
                  />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.goals}</Label>
                      <InfoTooltip content={t.tooltips.goalsField} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      value={formData.goals || ''}
                      onChange={(e) => handlePositiveNumberInput('goals', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.assists}</Label>
                      <InfoTooltip content={t.tooltips.assistsField} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      value={formData.assists || ''}
                      onChange={(e) => handlePositiveNumberInput('assists', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.teamGoalsWhileOnPitch}</Label>
                      <InfoTooltip content={t.tooltips.teamGoals} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      value={formData.teamGoalsWhileOnPitch || ''}
                      onChange={(e) => handlePositiveNumberInput('teamGoalsWhileOnPitch', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.playerInvolvements}</Label>
                      <InfoTooltip content={t.tooltips.playerInvolvements} />
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-secondary border border-border text-foreground font-bold" dir="ltr">
                      {formData.playerInvolvements}
                      <span className="text-xs text-muted-foreground ml-2">
                        ({involvementPct.toFixed(2)}%)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.recoveries}</Label>
                      <InfoTooltip content={t.tooltips.recoveries} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      value={formData.recoveries || ''}
                      onChange={(e) => handlePositiveNumberInput('recoveries', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label>{t.formLabels.turnovers}</Label>
                      <InfoTooltip content={t.tooltips.turnovers} />
                    </div>
                    <Input
                      type="number"
                      min="0"
                      value={formData.turnovers || ''}
                      onChange={(e) => handlePositiveNumberInput('turnovers', e.target.value)}
                      className="bg-input border-border"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>{t.formLabels.matchNotes}</Label>
                    <InfoTooltip content={t.tooltips.matchNotes} />
                  </div>
                  <Textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={4}
                    className="bg-input border-border resize-none"
                  />
                </div>

                {/* Video Upload - Multiple Videos */}
                <VideoUpload
                  videos={formData.videos}
                  onChange={(videos) => handleInputChange('videos', videos)}
                />

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button
                    onClick={handleSubmit}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-gold-hover gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {t.buttons.saveMatchData}
                  </Button>
                  <Button
                    onClick={() => setIsOpen(false)}
                    variant="outline"
                    className="border-border"
                  >
                    {t.buttons.cancel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
