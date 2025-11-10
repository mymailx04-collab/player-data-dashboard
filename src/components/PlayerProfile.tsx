import React, { useState, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useLanguage } from '../lib/LanguageContext';
import { useData } from '../lib/DataContext';
import { calculateSeasonStats } from '../lib/mockData';
import { Camera, Upload, Edit2, Check, X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export const PlayerProfile: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { currentSeason, currentClub, matches } = useData();
  const [playerPhoto, setPlayerPhoto] = useState<string | null>(() => {
    return localStorage.getItem('or-benda-photo');
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Editable player info
  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem('or-benda-name') || (isRTL ? 'אור בנדה' : 'OR BENDA');
  });
  const [jerseyNumber, setJerseyNumber] = useState(() => {
    return localStorage.getItem('or-benda-jersey') || '10';
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingJersey, setIsEditingJersey] = useState(false);
  const [tempName, setTempName] = useState(playerName);
  const [tempJersey, setTempJersey] = useState(jerseyNumber);

  const handleFileChange = (file: File) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      if (file.size <= 2 * 1024 * 1024) { // 2MB
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setPlayerPhoto(result);
          localStorage.setItem('or-benda-photo', result);
        };
        reader.readAsDataURL(file);
      } else {
        alert(isRTL ? 'הקובץ גדול מדי. מקסימום 2MB' : 'File too large. Max 2MB');
      }
    } else {
      alert(isRTL ? 'נא להעלות קובץ JPG או PNG בלבד' : 'Please upload JPG or PNG only');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      setPlayerName(tempName.trim());
      localStorage.setItem('or-benda-name', tempName.trim());
      setIsEditingName(false);
      toast.success(isRTL ? 'השם עודכן בהצלחה' : 'Name updated successfully');
    }
  };

  const handleSaveJersey = () => {
    if (tempJersey.trim() && !isNaN(Number(tempJersey))) {
      setJerseyNumber(tempJersey.trim());
      localStorage.setItem('or-benda-jersey', tempJersey.trim());
      setIsEditingJersey(false);
      toast.success(isRTL ? 'מספר החולצה עודכן בהצלחה' : 'Jersey number updated successfully');
    } else {
      toast.error(isRTL ? 'נא להזין מספר תקין' : 'Please enter a valid number');
    }
  };

  const handleCancelName = () => {
    setTempName(playerName);
    setIsEditingName(false);
  };

  const handleCancelJersey = () => {
    setTempJersey(jerseyNumber);
    setIsEditingJersey(false);
  };

  // Calculate stats from current matches
  const stats = calculateSeasonStats(matches);
  const accentColor = currentClub?.accentColor || '#FDD835';

  return (
    <Card className="relative overflow-hidden rounded-[20px] bg-card 
                     border border-border p-4 sm:p-6 shadow-lg dark:shadow-[0_4px_20px_rgba(0,0,0,0.6)]
                     animate-fade-in transition-colors duration-300">
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Player Photo Upload */}
        <div className="relative">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={handleClick}
            className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden cursor-pointer
                       border-4 transition-all duration-300
                       ${isDragging 
                         ? 'border-primary shadow-[0_0_20px_rgba(253,216,53,0.6)]' 
                         : 'border-border hover:border-primary'
                       }
                       ${!playerPhoto ? 'flex items-center justify-center' : ''}`}
            title={t.playerProfile.dragDropHint}
          >
            {playerPhoto ? (
              <img 
                src={playerPhoto} 
                alt="OR BENDA" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-muted flex flex-col items-center justify-center gap-2 text-primary">
                <Camera className="w-8 h-8" />
                <Upload className="w-4 h-4" />
              </div>
            )}
          </div>
          
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleInputChange}
            className="hidden"
          />
          
          {/* Upload hint */}
          <p className="text-xs text-muted-foreground text-center mt-2 max-w-[130px]">
            {t.playerProfile.photoHint}
          </p>
        </div>

        {/* Player Info */}
        <div className="flex-1 space-y-3" dir={isRTL ? 'rtl' : 'ltr'}>
          <div>
            {/* Editable Player Name */}
            <div className="flex items-center gap-2 mb-1">
              {isEditingName ? (
                <>
                  <Input
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="text-foreground bg-input border-border max-w-xs"
                    dir={isRTL ? 'rtl' : 'ltr'}
                    autoFocus
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleSaveName}
                    className="text-green-600 hover:text-green-600 dark:text-green-500 dark:hover:text-green-400"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleCancelName}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <h1 className="text-foreground tracking-tight">
                    {playerName}
                  </h1>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setTempName(playerName);
                      setIsEditingName(true);
                    }}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>

            {/* Editable Jersey Number */}
            <div className="flex items-center gap-3 text-muted-foreground">
              <span>{t.playerProfile.position}</span>
              <span className="text-primary">•</span>
              {isEditingJersey ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={tempJersey}
                    onChange={(e) => setTempJersey(e.target.value)}
                    className="w-20 text-primary bg-input border-border"
                    dir="ltr"
                    autoFocus
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleSaveJersey}
                    className="text-green-600 hover:text-green-600 dark:text-green-500 dark:hover:text-green-400 h-8 w-8"
                  >
                    <Check className="w-3 h-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleCancelJersey}
                    className="text-muted-foreground hover:text-foreground h-8 w-8"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-primary font-bold">{jerseyNumber}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setTempJersey(jerseyNumber);
                      setIsEditingJersey(true);
                    }}
                    className="text-muted-foreground hover:text-primary h-6 w-6"
                  >
                    <Edit2 className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 text-xs sm:text-sm">
            <div className="bg-secondary px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg">
              <span className="text-muted-foreground">{t.playerProfile.team}</span>
              <span className="text-foreground font-medium ml-1 sm:ml-2">{currentClub?.name || 'N/A'}</span>
            </div>
            <div className="bg-secondary px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg">
              <span className="text-muted-foreground">{t.playerProfile.season}</span>
              <span className="text-foreground font-medium ml-1 sm:ml-2">{currentSeason?.name || 'N/A'}</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-2">
            <div className="text-center">
              <div className="text-xl font-bold" style={{ color: accentColor }}>{matches.length}</div>
              <div className="text-muted-foreground text-xs uppercase">{t.playerProfile.matches}</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <div className="text-xl font-bold" style={{ color: accentColor }}>{stats.avgRating}</div>
              <div className="text-muted-foreground text-xs uppercase">{t.playerProfile.avgRating}</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <div className="text-xl font-bold" style={{ color: accentColor }}>{stats.goals}</div>
              <div className="text-muted-foreground text-xs uppercase">{t.playerProfile.goals}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Background gradient effect - uses club accent color */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" 
        style={{ 
          background: `radial-gradient(circle, ${accentColor}20 0%, transparent 70%)` 
        }}
      />
    </Card>
  );
};
