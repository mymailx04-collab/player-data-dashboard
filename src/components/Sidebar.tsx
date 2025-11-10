import React from 'react';
import { useLanguage } from '../lib/LanguageContext';
import { LayoutDashboard, List, FileText, Target, PenSquare, Settings } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  collapsed: boolean;
  isMobile?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, collapsed, isMobile = false, onClose }) => {
  const { t, isRTL } = useLanguage();

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'matchLog', label: t.nav.matchLog, icon: List },
    { id: 'matchDetails', label: t.nav.matchDetails, icon: FileText },
    { id: 'analysisDrills', label: t.nav.analysisDrills, icon: Target },
    { id: 'dataEntry', label: t.nav.dataEntry, icon: PenSquare },
    { id: 'settings', label: t.nav.settings, icon: Settings }
  ];

  return (
    <div 
      className={`
        ${isMobile ? 'fixed inset-y-0 z-50 w-[280px]' : (collapsed ? 'w-[72px]' : 'w-[280px]')}
        ${isMobile ? (isRTL ? 'right-0' : 'left-0') : ''}
        bg-[#FFFFFF] dark:bg-[#2A2A2E] 
        ${!isMobile ? `border-${isRTL ? 'l' : 'r'}` : ''}
        border-[#E0E0E0] dark:border-[#444444]
        flex flex-col 
        transition-all duration-300 ease-in-out
        ${isMobile ? 'shadow-2xl' : ''}
      `}
    >
      {!collapsed && (
        <div className="p-6 border-b border-[#E0E0E0] dark:border-[#444444]">
          <div className="flex items-center gap-3" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold">OB</span>
            </div>
            <div>
              <h1 className="text-foreground font-semibold">{t.appTitle}</h1>
              <p className="text-muted-foreground text-xs">{t.appSubtitle}</p>
            </div>
          </div>
        </div>
      )}

      {collapsed && (
        <div className="p-4 border-b border-[#E0E0E0] dark:border-[#444444] flex justify-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <span className="text-primary-foreground font-bold">OB</span>
          </div>
        </div>
      )}

      <TooltipProvider delayDuration={0}>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              const button = (
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl 
                    transition-all duration-300 
                    relative
                    ${isActive
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'text-muted-foreground hover:bg-[rgba(253,216,53,0.15)] dark:hover:bg-[rgba(253,216,53,0.25)] hover:text-foreground'
                    } 
                    ${collapsed ? 'justify-center' : (isRTL ? 'flex-row-reverse' : '')}
                  `}
                >
                  {isActive && !collapsed && (
                    <div 
                      className={`absolute ${isRTL ? 'right-0' : 'left-0'} top-0 bottom-0 w-1 bg-[#FDD835] rounded-r-full`}
                    />
                  )}
                  <Icon className="w-5 h-5" />
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </button>
              );

              return (
                <li key={item.id}>
                  {collapsed ? (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        {button}
                      </TooltipTrigger>
                      <TooltipContent side={isRTL ? 'left' : 'right'} className="bg-[#FFFFFF] dark:bg-[#2A2A2E] border-[#E0E0E0] dark:border-[#444444]">
                        <p>{item.label}</p>
                      </TooltipContent>
                    </Tooltip>
                  ) : (
                    button
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </TooltipProvider>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-[#E0E0E0] dark:border-[#444444]">
          <div className="text-muted-foreground text-xs text-center">
            <p>© 2024 OR BENDA</p>
            <p className="text-primary">v1.0</p>
          </div>
        </div>
      )}
    </div>
  );
};
