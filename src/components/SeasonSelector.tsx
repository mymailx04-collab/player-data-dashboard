import React, { useState } from 'react';
import { useData } from '../lib/DataContext';
import { useLanguage } from '../lib/LanguageContext';
import { getTranslation } from '../lib/translations';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Plus, Edit, Trash2 } from 'lucide-react';

export const SeasonSelector: React.FC = () => {
  const { seasons, currentSeasonId, setCurrentSeasonId, addSeason, updateSeason, deleteSeason } = useData();
  const { language } = useLanguage();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newSeasonName, setNewSeasonName] = useState('');

  const handleAddSeason = () => {
    if (!newSeasonName.trim()) return;
    
    addSeason({
      name: newSeasonName,
      clubs: []
    });
    
    setNewSeasonName('');
    setIsAddDialogOpen(false);
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Select value={currentSeasonId} onValueChange={setCurrentSeasonId}>
        <SelectTrigger className="w-[140px] sm:w-[200px] bg-primary border-primary text-primary-foreground">
          <SelectValue placeholder={getTranslation(language, 'selectSeason')} />
        </SelectTrigger>
        <SelectContent className="bg-card border-primary">
          {seasons.map(season => (
            <SelectItem key={season.id} value={season.id} className="text-foreground focus:bg-secondary">
              {season.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogTrigger asChild>
          <Button 
            variant="outline" 
            size="icon"
            className="bg-primary border-primary text-primary-foreground hover:bg-gold-hover hover:text-primary-foreground"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-card border-primary text-foreground">
          <DialogHeader>
            <DialogTitle>{getTranslation(language, 'addNewSeason')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="seasonName">{getTranslation(language, 'seasonName')}</Label>
              <Input
                id="seasonName"
                value={newSeasonName}
                onChange={(e) => setNewSeasonName(e.target.value)}
                placeholder="2025/26"
                className="bg-input border-primary text-foreground"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddDialogOpen(false)}
              className="bg-secondary border-primary text-foreground hover:bg-[#E0E0E0] dark:hover:bg-[#4A4952]"
            >
              {getTranslation(language, 'buttons.cancel')}
            </Button>
            <Button 
              onClick={handleAddSeason}
              className="bg-primary text-primary-foreground hover:bg-gold-hover"
            >
              {getTranslation(language, 'addNewSeason')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
