import React from 'react';
import { useLanguage } from '../lib/LanguageContext';
import { Button } from './ui/button';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'he' : 'en');
  };

  return (
    <Button
      onClick={toggleLanguage}
      variant="outline"
      size="sm"
      className="flex items-center gap-1 sm:gap-2 bg-transparent border-border 
                 text-muted-foreground hover:border-primary hover:text-primary hover:bg-transparent
                 transition-all duration-300 rounded-xl text-xs sm:text-sm"
    >
      <Globe className="w-4 h-4" />
      <span className="hidden sm:inline">{t.languageToggle}</span>
    </Button>
  );
};
