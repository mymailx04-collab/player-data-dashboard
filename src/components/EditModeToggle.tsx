import React from 'react';
import { useData } from '../lib/DataContext';
import { useLanguage } from '../lib/LanguageContext';
import { getTranslation } from '../lib/translations';
import { Button } from './ui/button';
import { Edit, Eye } from 'lucide-react';

export const EditModeToggle: React.FC = () => {
  const { editMode, setEditMode } = useData();
  const { language } = useLanguage();

  return (
    <Button
      variant={editMode ? "default" : "outline"}
      size="sm"
      onClick={() => setEditMode(!editMode)}
      className={
        editMode 
          ? "bg-primary text-primary-foreground hover:bg-gold-hover text-xs sm:text-sm" 
          : "bg-[#FDD835] border-primary text-[#1A1A1A] hover:bg-[#FBC02D] hover:text-[#1A1A1A] text-xs sm:text-sm"
      }
    >
      <span className="flex items-center gap-1 sm:gap-2">
        {editMode ? <Eye className="h-4 w-4" key="eye" /> : <Edit className="h-4 w-4" key="edit" />}
        <span className="hidden sm:inline">{editMode ? getTranslation(language, 'viewMode') : getTranslation(language, 'editMode')}</span>
      </span>
    </Button>
  );
};
