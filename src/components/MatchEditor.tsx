import React, { useState, useEffect } from 'react';
import { useLanguage } from '../lib/LanguageContext';
import { useData } from '../lib/DataContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RatingSelector } from './RatingSelector';
import { PositionChipSelector } from './PositionChipSelector';
import { InfoTooltip } from './InfoTooltip';
import { VideoUpload, VideoItem } from './VideoUpload';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { Match, PositionChip, calculateInvolvementPercentage } from '../lib/mockData';

interface MatchEditorProps {
  match: Match;
  isOpen: boolean;
  onClose: () => void;
}

export const MatchEditor: React.FC<MatchEditorProps> = ({ match, isOpen, onClose }) => {
  const { t, isRTL } = useLanguage();
  const { updateMatch, teams, currentSeason } = useData();

  const [formData, setFormData] = useState({
    clubId: match.clubId,
    date: match.date,
    competitionType: match.type,
    homeAway: match.homeAway,
    opponent: match.opponent,
    finalScore: match.finalScore,
    result: match.result,
    minutes: match.minutes,
    onMinute: match.onMinute || 0,
    offMinute: match.offMinute || 90,
    positions: match.positions,
    goals: match.goals,
    assists: match.assists,
    teamGoalsWhileOnPitch: match.teamGoalsWhileOnPitch,
    playerInvolvements: match.playerInvolvements,
    recoveries: match.recoveries,
    turnovers: match.turnovers,
    rating: match.rating,
    notes: match.notes,
    videoUrl: match.videoUrl || '',
    videos: match.videos || []
  });

  useEffect(() => {
    // Reset form when match changes
    setFormData({
      clubId: match.clubId,
      date: match.date,
      competitionType: match.type,
      homeAway: match.homeAway,
      opponent: match.opponent,
      finalScore: match.finalScore,
      result: match.result,
      minutes: match.minutes,
      onMinute: match.onMinute || 0,
      offMinute: match.offMinute || 90,
      positions: match.positions,
      goals: match.goals,
      assists: match.assists,
      teamGoalsWhileOnPitch: match.teamGoalsWhileOnPitch,
      playerInvolvements: match.playerInvolvements,
      recoveries: match.recoveries,
      turnovers: match.turnovers,
      rating: match.rating,
      notes: match.notes,
      videoUrl: match.videoUrl || '',
      videos: match.videos || []
    });
  }, [match]);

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

  const handleSubmit = () => {
    // Validation
    if (!formData.date || !formData.opponent || formData.rating === 0 || formData.positions.length === 0) {
      toast.error(t.messages.fillRequired);
      return;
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

    const updatedMatchData = {
      clubId: formData.clubId,
      type: formData.competitionType,
      date: formData.date,
      homeAway: formData.homeAway,
      opponent: formData.opponent,
      finalScore: formData.finalScore,
      result: result || 'draw',
      minutes: formData.minutes,
      onMinute: formData.onMinute,
      offMinute: formData.offMinute,
      positions: formData.positions,
      goals: formData.goals,
      assists: formData.assists,
      teamGoalsWhileOnPitch: formData.teamGoalsWhileOnPitch,
      playerInvolvements: formData.playerInvolvements,
      recoveries: formData.recoveries,
      turnovers: formData.turnovers,
      rating: formData.rating,
      involvement: involvementPct,
      netPossessionImpact: match.netPossessionImpact,
      notes: formData.notes,
      videoUrl: formData.videoUrl,
      videos: formData.videos,
      hasVideo: !!formData.videoUrl || formData.videos.length > 0
    };

    updateMatch(match.id, updatedMatchData);
    toast.success(isRTL ? 'המשחק עודכן בהצלחה' : 'Match updated successfully');
    onClose();
  };

  const involvementPct = calculateInvolvementPercentage(
    formData.playerInvolvements,
    formData.teamGoalsWhileOnPitch
  );

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div 
        className={`fixed top-0 ${isRTL ? 'left-0' : 'right-0'} h-full w-full sm:max-w-2xl
                   bg-background sm:border-${isRTL ? 'r' : 'l'} border-border z-50
                   shadow-2xl overflow-y-auto animate-slide-in sm:rounded-${isRTL ? 'r' : 'l'}-[20px]`}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-foreground">
              {t.editMatchData}
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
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
              <select
                value={formData.clubId}
                onChange={(e) => handleInputChange('clubId', e.target.value)}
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
              </select>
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
            <div className="grid grid-cols-2 gap-4">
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
              <select
                value={formData.opponent}
                onChange={(e) => handleInputChange('opponent', e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-input border border-border
                           text-foreground hover:border-primary focus:border-primary
                           focus:outline-none focus:ring-2 focus:ring-primary/20"
                dir={isRTL ? 'rtl' : 'ltr'}
              >
                <option value="">{t.placeholders.selectTeam}</option>
                {teams.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>
            </div>

            {/* Final Score & Result */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.finalScore}</Label>
                  <InfoTooltip content={t.tooltips.finalScore} />
                </div>
                <Input
                  type="text"
                  placeholder={t.placeholders.enterScore}
                  value={formData.finalScore}
                  onChange={(e) => handleInputChange('finalScore', e.target.value)}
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

            {/* Minutes & On/Off */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.minutesPlayed}</Label>
                  <InfoTooltip content={t.tooltips.minutesPlayed} />
                </div>
                <Input
                  type="number"
                  value={formData.minutes}
                  onChange={(e) => handlePositiveNumberInput('minutes', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.onMinute}</Label>
                  <InfoTooltip content={t.tooltips.onMinute} />
                </div>
                <Input
                  type="number"
                  value={formData.onMinute}
                  onChange={(e) => handlePositiveNumberInput('onMinute', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.offMinute}</Label>
                  <InfoTooltip content={t.tooltips.offMinute} />
                </div>
                <Input
                  type="number"
                  value={formData.offMinute}
                  onChange={(e) => handlePositiveNumberInput('offMinute', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>
            </div>

            {/* Positions */}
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

            {/* Match Rating */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>{t.formLabels.matchRating}</Label>
                <InfoTooltip content={t.tooltips.matchRating} />
              </div>
              <RatingSelector
                rating={formData.rating}
                onChange={(rating) => handleInputChange('rating', rating)}
              />
            </div>

            {/* Goals & Assists */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.goals}</Label>
                  <InfoTooltip content={t.tooltips.goalsField} />
                </div>
                <Input
                  type="number"
                  value={formData.goals}
                  onChange={(e) => handlePositiveNumberInput('goals', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.assists}</Label>
                  <InfoTooltip content={t.tooltips.assistsField} />
                </div>
                <Input
                  type="number"
                  value={formData.assists}
                  onChange={(e) => handlePositiveNumberInput('assists', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>
            </div>

            {/* Team Goals & Involvement */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.teamGoalsWhileOnPitch}</Label>
                  <InfoTooltip content={t.tooltips.teamGoals} />
                </div>
                <Input
                  type="number"
                  value={formData.teamGoalsWhileOnPitch}
                  onChange={(e) => handlePositiveNumberInput('teamGoalsWhileOnPitch', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.playerInvolvements}</Label>
                  <InfoTooltip content={t.tooltips.playerInvolvements} />
                </div>
                <Input
                  type="number"
                  value={formData.playerInvolvements}
                  className="bg-secondary border-border cursor-not-allowed"
                  dir="ltr"
                  disabled
                />
                <p className="text-xs text-muted-foreground">
                  {t.helpText.involvementCalculation}
                </p>
              </div>
            </div>

            {/* Involvement % Display */}
            <div className="bg-secondary p-4 rounded-xl border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {t.kpis.involvement}
                  </p>
                  <p className="text-2xl font-bold text-primary" dir="ltr">
                    {involvementPct.toFixed(1)}%
                  </p>
                </div>
                <div className="text-right" dir="ltr">
                  <p className="text-sm text-muted-foreground">
                    {formData.playerInvolvements} / {formData.teamGoalsWhileOnPitch}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ({isRTL ? 'מעורבויות / שערי קבוצה' : 'Involvements / Team Goals'})
                  </p>
                </div>
              </div>
            </div>

            {/* Recoveries & Turnovers */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.recoveries}</Label>
                  <InfoTooltip content={t.tooltips.recoveries} />
                </div>
                <Input
                  type="number"
                  value={formData.recoveries}
                  onChange={(e) => handlePositiveNumberInput('recoveries', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label>{t.formLabels.turnovers}</Label>
                  <InfoTooltip content={t.tooltips.turnovers} />
                </div>
                <Input
                  type="number"
                  value={formData.turnovers}
                  onChange={(e) => handlePositiveNumberInput('turnovers', e.target.value)}
                  className="bg-input border-border"
                  dir="ltr"
                  min="0"
                />
              </div>
            </div>

            {/* Videos */}
            <VideoUpload
              videos={formData.videos}
              onChange={(videos) => handleInputChange('videos', videos)}
            />

            {/* Match Notes */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>{t.formLabels.matchNotes}</Label>
                <InfoTooltip content={t.tooltips.matchNotes} />
              </div>
              <Textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder={isRTL ? 'הערות והתבוננות למשחק' : 'Match observations and notes'}
                className="min-h-[120px] bg-input border-border"
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={onClose}
                className="border-border text-foreground hover:bg-secondary bg-secondary gap-2"
              >
                <X className="w-4 h-4" />
                {t.buttons.cancel}
              </Button>
              <Button
                onClick={handleSubmit}
                className="bg-primary text-primary-foreground hover:bg-gold-hover gap-2"
              >
                <Save className="w-4 h-4" />
                {isRTL ? 'שמור' : 'Save'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
