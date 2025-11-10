import React from 'react';
import { useLanguage } from '../lib/LanguageContext';
import { Language } from '../lib/translations';
import { Globe, Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';

interface LanguageOption {
  code: Language;
  flag: string;
  name: string;
}

const languageOptions: LanguageOption[] = [
  { code: 'en', flag: '🇺🇸', name: 'English' },
  { code: 'he', flag: '🇮🇱', name: 'עברית' },
  { code: 'pt', flag: '🇵🇹', name: 'Português' },
  { code: 'es', flag: '🇪🇸', name: 'Español' },
];

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const currentLanguage = languageOptions.find((lang) => lang.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1 sm:gap-2 bg-transparent border-[rgba(255,255,255,0.2)] 
                     text-foreground hover:border-primary hover:text-primary hover:bg-transparent
                     transition-all duration-300 rounded-xl min-w-[100px] sm:min-w-[140px] justify-start text-xs sm:text-sm"
        >
          <Globe className="w-4 h-4" />
          <span className="flex items-center gap-1 sm:gap-1.5">
            <span>{currentLanguage?.flag}</span>
            <span className="hidden sm:inline">{currentLanguage?.name}</span>
          </span>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end"
        className="w-[180px]"
      >
        {languageOptions.map((option) => (
          <DropdownMenuItem
            key={option.code}
            onClick={() => setLanguage(option.code)}
            className={`
              flex items-center justify-between gap-2 px-3 py-2 rounded-lg cursor-pointer
              transition-all duration-200
              ${
                language === option.code
                  ? 'bg-[#FDD835] text-[#1A1A1A]'
                  : 'text-foreground'
              }
            `}
          >
            <span className="flex items-center gap-2">
              <span className="text-lg">{option.flag}</span>
              <span>{option.name}</span>
            </span>
            {language === option.code && (
              <Check className="w-4 h-4 text-[#1A1A1A]" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
