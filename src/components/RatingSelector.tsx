import React from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

interface RatingSelectorProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

export const RatingSelector: React.FC<RatingSelectorProps> = ({
  value,
  onChange,
  label
}) => {
  const { isRTL } = useLanguage();
  
  // Generate rating options from 1 to 10 with 0.5 steps
  const ratingOptions: number[] = [];
  for (let i = 1; i <= 10; i += 0.5) {
    ratingOptions.push(i);
  }

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={`full-${i}`} className="w-4 h-4 fill-primary text-primary" />
      );
    }
    
    if (hasHalfStar && stars.length < 10) {
      stars.push(
        <div key="half" className="relative w-4 h-4">
          <Star className="absolute w-4 h-4 text-muted-foreground" />
          <div className="absolute overflow-hidden w-2">
            <Star className="w-4 h-4 fill-primary text-primary" />
          </div>
        </div>
      );
    }
    
    const emptyStars = 10 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-muted-foreground" />
      );
    }
    
    return stars;
  };

  return (
    <div className="space-y-2" dir={isRTL ? 'rtl' : 'ltr'}>
      {label && (
        <label className="text-sm text-foreground font-medium">{label}</label>
      )}
      
      {/* Dropdown selector */}
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full px-4 py-3 rounded-xl bg-input border border-border
                   text-foreground transition-all duration-200
                   hover:border-primary focus:border-primary focus:outline-none
                   focus:ring-2 focus:ring-primary/20"
        dir="ltr"
      >
        <option value={0}>Select rating...</option>
        {ratingOptions.map((rating) => (
          <option key={rating} value={rating}>
            {rating.toFixed(1)} / 10
          </option>
        ))}
      </select>
      
      {/* Visual star display */}
      {value > 0 && (
        <div className="flex items-center gap-1 p-3 rounded-xl bg-secondary/50 border border-border">
          <div className="flex gap-0.5">
            {renderStars(value)}
          </div>
          <span className="ml-2 text-foreground font-bold" dir="ltr">
            {value.toFixed(1)}
          </span>
        </div>
      )}
    </div>
  );
};
