import React, { useState } from 'react';
import { useData } from '../lib/DataContext';
import { useLanguage } from '../lib/LanguageContext';
import { getTranslation } from '../lib/translations';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Plus } from 'lucide-react';

export const ClubSelector: React.FC = () => {
  const { 
    currentSeason, 
    currentClubId, 
    setCurrentClubId, 
    addClub 
  } = useData();
  const { language } = useLanguage();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newClubData, setNewClubData] = useState({
    name: '',
    accentColor: '#FDD835',
    periodFrom: '',
    periodTo: ''
  });

  if (!currentSeason) return null;

  const handleAddClub = () => {
    if (!newClubData.name.trim()) return;
    
    addClub(currentSeason.id, {
      name: newClubData.name,
      logo: '',
      accentColor: newClubData.accentColor,
      periodFrom: newClubData.periodFrom,
      periodTo: newClubData.periodTo,
      matches: [],
      drills: []
    });
    
    setNewClubData({
      name: '',
      accentColor: '#FDD835',
      periodFrom: '',
      periodTo: ''
    });
    setIsAddDialogOpen(false);
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Select value={currentClubId} onValueChange={setCurrentClubId}>
        <SelectTrigger className="w-[140px] sm:w-[200px] bg-[#FDD835] border-primary text-[#1A1A1A]">
          <SelectValue placeholder={getTranslation(language, 'selectClub')} />
        </SelectTrigger>
        <SelectContent>
          {currentSeason.clubs.map(club => (
            <SelectItem key={club.id} value={club.id}>
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: club.accentColor }}
                />
                {club.name}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogTrigger asChild>
          <Button 
            variant="outline" 
            size="icon"
            className="bg-[#FDD835] border-primary text-[#1A1A1A] hover:bg-[#FBC02D] hover:text-[#1A1A1A]"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-background border-border text-foreground">
          <DialogHeader>
            <DialogTitle>{getTranslation(language, 'addNewClub')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="clubName">{getTranslation(language, 'clubName')}</Label>
              <Input
                id="clubName"
                value={newClubData.name}
                onChange={(e) => setNewClubData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Club Name"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div>
              <Label htmlFor="clubColor">{getTranslation(language, 'clubColor')}</Label>
              <div className="flex gap-2">
                <Input
                  id="clubColor"
                  type="color"
                  value={newClubData.accentColor}
                  onChange={(e) => setNewClubData(prev => ({ ...prev, accentColor: e.target.value }))}
                  className="w-20 h-10 bg-input border-border"
                />
                <Input
                  value={newClubData.accentColor}
                  onChange={(e) => setNewClubData(prev => ({ ...prev, accentColor: e.target.value }))}
                  className="flex-1 bg-input border-border text-foreground"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <Label htmlFor="periodFrom">{getTranslation(language, 'periodFrom')}</Label>
                <Input
                  id="periodFrom"
                  type="date"
                  value={newClubData.periodFrom}
                  onChange={(e) => setNewClubData(prev => ({ ...prev, periodFrom: e.target.value }))}
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="periodTo">{getTranslation(language, 'periodTo')}</Label>
                <Input
                  id="periodTo"
                  type="date"
                  value={newClubData.periodTo}
                  onChange={(e) => setNewClubData(prev => ({ ...prev, periodTo: e.target.value }))}
                  className="bg-input border-border text-foreground"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddDialogOpen(false)}
              className="bg-secondary text-foreground hover:bg-[#E0E0E0] dark:hover:bg-[#4A4952]"
            >
              {getTranslation(language, 'buttons.cancel')}
            </Button>
            <Button 
              onClick={handleAddClub}
              className="bg-primary text-primary-foreground hover:bg-gold-hover"
            >
              {getTranslation(language, 'addNewClub')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
