# OR BENDA Player Performance Tracker
## Complete Multilingual Dual-Theme Dashboard System

### 🎯 Overview
A professional, multilingual (English, Hebrew, Portuguese, Spanish) football player performance tracking system designed for coaches, scouts, and analysts. Supports seamless Light Mode / Dark Mode switching and instant RTL layout adaptation for Hebrew.

---

## ✨ Core Features

### 🌗 Theme System
- **Dark Mode**: `#35343C` background with gold (#FDD835) accents for a cinematic feel
- **Light Mode**: `#FFFFFF` background with darker gold (#FBC02D) accents for clarity
- **Theme Toggle**: Sun ☀️ / Moon 🌙 icons in header
- **Smooth Transitions**: 300ms duration between modes
- **LocalStorage Persistence**: Theme preference saved automatically
- **Adaptive Colors**: All components automatically adapt to the selected theme

### 🌍 Language System
- **Multilingual Support**: English 🇺🇸 | Hebrew 🇮🇱 | Portuguese 🇵🇹 | Spanish 🇪🇸
- **Dropdown Selector**: Clean, modern dropdown menu with flag icons
- **RTL Auto-Flip**: Complete layout reversal for Hebrew only
- **Dynamic Translation**: All UI text switches instantly
- **Browser Detection**: Auto-detects and preselects user's browser language on first load
- **LocalStorage Persistence**: Language preference saved across sessions

### 🧍‍♂️ Player Profile
- **Photo Upload**: Drag & drop functionality with 📸 icon
- **Circular Display**: 50% border radius, 132px size
- **File Validation**: JPG/PNG only, max 2MB
- **Hover Effects**: Gold border glow (#FDD835)
- **Player Info Display**:
  - Name: OR BENDA
  - Jersey: #10
  - Position: Striker / Left Wing
  - Team: Maccabi Haifa
  - Quick Stats: Matches, Avg Rating, Goals

### 📊 KPI Dashboard (8 Cards)

#### Card 1-7: Standard KPIs
1. **Minutes Played** - Total match time
2. **Goals** - Total goals scored
3. **Assists** - Total assists provided
4. **G+A per 90** - Goals + Assists per 90 minutes
5. **Recoveries** - Total ball recoveries
6. **Turnovers/90** - Ball losses per 90 minutes
7. **Avg Match Rating** - Average rating (1-10, half-step precision)

#### Card 8: Goal Involvement % (Special)
- **Purpose**: Track percentage of team goals OR was involved in
- **Formula**: `(Player Involvements ÷ Team Goals While On Pitch) × 100`
- **Display Components**:
  - Main percentage (large, color-coded)
  - Team Goals While On Pitch (integer)
  - OR's Involvements (integer)
  - Tooltip explanation
- **Color Coding**:
  - ≥70% → Green (#4CAF50)
  - 40-69% → Yellow (#FDD835)
  - <40% → Red (#F44336)

### ⚽ Match Data Structure

Each match includes:
- **Basic Info**: Date, Opponent, Competition Type, Home/Away, Final Score
- **Position(s)**: Multi-select with colored chips and optional minute ranges
  - Attack (Red): ST, LW, RW
  - Midfield (Yellow): CAM, CM, CDM
  - Defense (Blue): LB, RB, CB
  - Goalkeeper (Gray): GK
- **Performance Stats**:
  - Minutes Played (On/Off minutes)
  - Goals, Assists (positive integers only)
  - Team Goals While On Pitch
  - Player Involvements (auto-calculated: goals + assists)
  - Recoveries, Turnovers
- **Rating**: 1-10 with half-step precision (1.0, 1.5, 2.0, ..., 10.0)
- **Involvement %**: Auto-calculated
- **Notes**: Match commentary
- **Video**: Optional URL storage

### 🧮 Rating System (Half-Step Precision)
- **Range**: 1.0 to 10.0
- **Step Size**: 0.5
- **Allowed Values**: 1, 1.5, 2, 2.5, ..., 9.5, 10
- **UI Components**:
  - Dropdown selector showing "X.X / 10"
  - Visual star display (10 stars max)
  - Half-star rendering for .5 values
- **Colors**:
  - Selected: #FDD835 (gold)
  - Unselected: Muted gray

### 🎯 Position Selection
- **Multi-Select**: Player can play multiple positions per match
- **Colored Chips**: Category-based colors (Attack/Midfield/Defense/GK)
- **Minute Ranges**: Optional (e.g., "LW 1-45', ST 46-90'")
- **Animation**: Smooth chip add/remove transitions
- **Dropdown Grid**: 2-column layout for available positions

### 📋 Match Log Table

**Columns**:
1. Date
2. Opponent
3. H/A (Home/Away badge)
4. Result (Score + Win/Draw/Loss badge)
5. Positions (Multi-chip display with minute ranges)
6. Goals (center-aligned, bold)
7. Assists (center-aligned, bold)
8. Rating (gold badge, 1 decimal)
9. Involvement % (color-coded badge)
10. Notes (truncated text)
11. Video (🎥 icon if available)

**Features**:
- Alternating row colors
- Hover highlight (gold tint)
- Responsive design
- Search & filter functionality
- Export capability

### 📈 Analytics & Charts

#### Performance Trend Chart (Line)
- **X-Axis**: Match dates
- **Y-Axis**: Dual metrics
- **Lines**:
  1. Rating (gold, thick stroke)
  2. Involvement % (chart-2 color)
- **Theme-Aware**: Colors adapt to light/dark mode

#### Goals & Assists Chart (Bar)
- **X-Axis**: Match dates
- **Y-Axis**: Count
- **Bars**:
  1. Goals (gold)
  2. Assists (chart-3 color)
- **Rounded Tops**: 8px radius
- **Theme-Aware**: Adapts to mode

### ⚙️ Data Entry Form

**Layout**: Right-sliding panel (800px width)

**Fields** (All with validation):
1. **Date** - Date picker
2. **Competition Type** - Dropdown (League/Cup/European/Friendly)
3. **Home/Away** - Toggle selector
4. **Opponent** - Dropdown with "+ Add New Team" option
5. **Final Score** - Text input (e.g., "2-1")
6. **Result** - Optional dropdown (auto-calculated from score)
7. **Minutes Played** - Positive integer
8. **On/Off Minutes** - Sub-appearance tracking
9. **Positions** - Multi-chip selector with minute ranges
10. **Match Rating** - Half-step selector (1-10)
11. **Goals** - Positive integer
12. **Assists** - Positive integer
13. **Team Goals While On Pitch** - Positive integer
14. **Player Involvements** - Auto-calculated display
15. **Recoveries** - Positive integer
16. **Turnovers** - Positive integer
17. **Match Notes** - Textarea
18. **Video URL** - Optional link

**Validation Rules**:
- All numeric fields: Positive values only (0+)
- Required fields: Date, Opponent, Rating, Position(s)
- Auto-calculations:
  - Player Involvements = Goals + Assists
  - Involvement % = (Player Involvements ÷ Team Goals) × 100
  - Result (if not set) = Calculated from Final Score

**Actions**:
- **Save**: Validates, calculates, saves to localStorage, shows toast
- **Cancel**: Closes panel without saving

### 🎨 Design System

#### Colors
- **Primary Accent**: #FDD835 (Gold)
- **Dark Background**: #0E0E10
- **Dark Card**: #1A1B1E
- **Light Background**: #FAFAFA
- **Light Card**: #FFFFFF
- **Border Dark**: rgba(255,255,255,0.08)
- **Border Light**: rgba(0,0,0,0.1)

#### Typography
- **English**: Inter (Google Font)
- **Hebrew**: Assistant / Heebo (Google Font)
- **Default Sizes**: Controlled by HTML elements (no text-* classes unless needed)
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

#### Spacing
- **Base Unit**: 8px
- **Common Values**: 8, 16, 24, 32, 48px
- **Grid Gaps**: 16-24px

#### Corner Radius
- **Cards**: 20px (rounded-[20px])
- **Buttons**: 12px (rounded-xl)
- **Inputs**: 12px (rounded-xl)
- **Pills**: 9999px (rounded-full)

#### Shadows
- **Light Mode**: 0 2px 8px rgba(0,0,0,0.05)
- **Dark Mode**: 0 4px 20px rgba(0,0,0,0.6)
- **Hover Glow**: 0 0 10px rgba(253,216,53,0.5)

#### Transitions
- **Duration**: 150-300ms
- **Easing**: ease-out
- **Properties**: all, colors, transform, opacity

### 🛠 Technical Implementation

#### State Management
- **DataContext**: Matches, Teams, Positions
- **LanguageContext**: Current language, translations, RTL state
- **ThemeContext**: Current theme (light/dark)
- **LocalStorage**: Persists theme, language, matches, teams, player photo

#### Data Calculations
```javascript
// Involvement Percentage
involvementPct = (playerInvolvements / teamGoalsWhileOnPitch) * 100

// G+A per 90
goalsAssistsPer90 = ((goals + assists) / (minutes / 90)).toFixed(2)

// Turnovers per 90
turnoversPer90 = (turnovers / (minutes / 90)).toFixed(2)

// Season Averages
avgRating = totalRating / matchCount
avgInvolvement = (totalPlayerInvolvements / totalTeamGoals) * 100
```

#### Validation
- **Positive Numbers**: All numeric inputs block negative values
- **File Upload**: Max 2MB, JPG/PNG only
- **Required Fields**: Highlighted before submission
- **Auto-Calculation**: Player involvements, involvement %, result

#### Components Structure
```
/components
  ├── KPICard.tsx - Standard metric card
  ├── InvolvementKPICard.tsx - Special involvement card
  ├── PlayerProfile.tsx - Photo upload & info
  ├── RatingSelector.tsx - Half-step rating UI
  ├── PositionChipSelector.tsx - Multi-position selector
  ├── ThemeToggle.tsx - Theme switcher button
  ├── LanguageSelector.tsx - Language dropdown selector (English, Hebrew, Portuguese, Spanish)
  ├── Sidebar.tsx - Navigation menu
  └── pages/
      ├── Dashboard.tsx - Main KPI view
      ├── MatchLog.tsx - Table view
      ├── DataEntry.tsx - Form panel
      └── ...
```

### 🎯 User Flows

#### Adding a Match
1. Click floating "+" button (bottom-right)
2. Panel slides in from right (or left for RTL)
3. Fill required fields (Date, Opponent, Rating, Position)
4. System auto-calculates:
   - Player involvements from goals + assists
   - Involvement % from player/team goals
   - Result from final score (if not manually set)
5. Click "Save Match Data"
6. Toast confirmation appears
7. Panel closes
8. Match appears in log and updates dashboard KPIs

#### Switching Themes
1. Click sun/moon icon in header
2. 300ms smooth transition
3. All colors update:
   - Background, cards, text, borders
   - Chart colors, table rows
   - Shadows and accents
4. Preference saved to localStorage

#### Switching Languages
1. Click the 🌍 Language dropdown button in the header
2. Select your preferred language from the dropdown menu (English, Hebrew, Portuguese, or Spanish)
3. Instant text translation and layout adjustment (RTL for Hebrew)
3. Layout flips to RTL (if Hebrew)
4. All tables, charts, forms adapt direction
5. Preference saved to localStorage

### 📱 Responsive Design
- **Desktop First**: Optimized for 1920x1080+
- **Grid Layouts**: Auto-adjust columns
- **Table Scrolling**: Horizontal overflow on small screens
- **Touch Targets**: Minimum 44x44px
- **Mobile Considerations**: Form fields stack vertically

### 🔒 Data Privacy
- **Local Storage Only**: No external API calls
- **No PII Collection**: System not designed for sensitive data
- **Client-Side**: All calculations in browser
- **Export Option**: User controls data export

---

## 🚀 Future Enhancements

### Potential Features
- Video playback integration
- Advanced filtering (date ranges, opponent tiers)
- Comparative analytics (vs team average)
- Position heat maps
- Export to PDF/CSV
- Multi-season comparison
- Mobile app companion

---

## 📝 Notes for Developers

### Key Principles
1. **Never use text-* Tailwind classes** unless user requests font changes
2. **Positive values only** for all numeric stat inputs
3. **Half-step precision** for ratings (0.5 increments)
4. **Auto-calculate** derived metrics (involvement %, per 90 stats)
5. **Smooth transitions** for all theme/language changes
6. **LocalStorage first** for data persistence
7. **Multilingual everything** - fully translated UI in 4 languages, no hardcoded strings

### Color Usage
- Primary accent (`#FDD835`) for:
  - Active states, selected items
  - Important metrics, top performers
  - Hover effects, focus rings
- Theme-aware classes:
  - `bg-card`, `text-foreground`, `border-border`
  - Never hardcode `#0E0E10` or `#FFFFFF`
- CSS variables:
  - `var(--color-background)`
  - `var(--color-foreground)`
  - `var(--color-border)`
  - `var(--color-muted-foreground)`

### RTL Considerations
- Use `dir={isRTL ? 'rtl' : 'ltr'}` on containers
- Mirror padding/margin with template strings: `p${isRTL ? 'r' : 'l'}-4`
- Icons/logos remain LTR even in Hebrew mode
- Numbers always display LTR (use `dir="ltr"`)

---

## 🎓 Summary

The OR BENDA Player Performance Tracker is a comprehensive, professional-grade system that combines:
- **Dual-theme aesthetics** (premium gold theme for both light and dark modes)
- **Multilingual functionality** (English, Hebrew, Portuguese, Spanish with RTL support for Hebrew)
- **Advanced metrics** (involvement %, half-step ratings)
- **Intuitive UX** (drag-drop uploads, multi-select positions)
- **Data-driven insights** (charts, KPIs, trend analysis)

Built with React, TypeScript, Tailwind CSS, and Shadcn/UI components, it provides coaches and analysts with a complete toolkit for tracking and analyzing player performance across seasons.
