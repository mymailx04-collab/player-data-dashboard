import React from 'react';
import { useTheme } from '../lib/ThemeContext';
import { useLanguage } from '../lib/LanguageContext';
import { Button } from './ui/button';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <Button
      onClick={toggleTheme}
      variant="outline"
      size="icon"
      className="bg-transparent border-border w-9 h-9 sm:w-10 sm:h-10
                 text-muted-foreground hover:border-primary hover:text-primary 
                 hover:bg-transparent transition-all duration-300 rounded-xl"
      title={t.themeToggle}
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
      ) : (
        <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
      )}
    </Button>
  );
};
