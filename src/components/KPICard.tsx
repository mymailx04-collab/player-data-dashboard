import React, { useState } from 'react';
import { Card } from './ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { InfoTooltip } from './InfoTooltip';
import { useTheme } from '../lib/ThemeContext';

interface KPICardProps {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  delay?: number;
  tooltip?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ 
  label, 
  value, 
  icon,
  trend = 'neutral', 
  trendValue,
  delay = 0,
  tooltip
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { theme } = useTheme();

  return (
    <Card 
      className="relative overflow-hidden rounded-[20px] bg-card border border-border 
                 transition-all duration-300 hover:scale-[1.03] cursor-pointer animate-fade-in
                 shadow-lg hover:shadow-xl"
      style={{ 
        animationDelay: `${delay}ms`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-transparent" />
      
      <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
        {/* Header with icon and small label */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon && (
              <div className={`text-primary text-xl transition-all ${isHovered ? 'scale-110' : ''}`}>
                {icon}
              </div>
            )}
            <p className="text-muted-foreground text-sm uppercase tracking-wide">{label}</p>
            {tooltip && <InfoTooltip content={tooltip} side="top" />}
          </div>
          {trendValue && (
            <div className={`flex items-center gap-1 text-xs ${
              trend === 'up' ? 'text-[#4CAF50]' : trend === 'down' ? 'text-[#F44336]' : 'text-muted-foreground'
            }`}>
              {trend === 'up' && <TrendingUp className="w-3 h-3" />}
              {trend === 'down' && <TrendingDown className="w-3 h-3" />}
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        
        {/* Bold Label */}
        <div className="uppercase tracking-wide text-sm sm:text-base" style={{
          color: theme === 'light' ? '#111111' : '#FFFFFF',
          fontWeight: 700
        }}>
          {label}
        </div>
        
        {/* Value */}
        <div className="text-foreground tracking-tight text-2xl sm:text-3xl" style={{
          fontWeight: 600
        }}>
          {value}
        </div>
      </div>
    </Card>
  );
};
