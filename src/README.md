# ⚽ OR BENDA Player Performance Tracker

A professional, multilingual football player performance tracking system with dual-theme support designed for coaches, scouts, and analysts. Supports English, Hebrew, Portuguese, and Spanish.

## 🌟 Features

### 🌗 Dual Theme System
- **Dark Mode**: Premium cinematic design with `#0E0E10` background
- **Light Mode**: Clean modern design with `#FAFAFA` background
- Toggle with sun ☀️ / moon 🌙 button in header
- Smooth 300ms transitions between modes

### 🌍 Multilingual Support
- **Four Languages**: English 🇺🇸 | Hebrew 🇮🇱 | Portuguese 🇵🇹 | Spanish 🇪🇸
- Modern dropdown language selector with flag icons
- Complete RTL layout flip for Hebrew
- Instant language switching
- Browser language auto-detection on first load
- All UI elements fully translated

### 📊 Comprehensive Analytics
- **8 KPI Cards** including:
  - Minutes Played, Goals, Assists, G+A per 90
  - Recoveries, Turnovers/90, Average Rating
  - **Goal Involvement %** with color-coded display
- **Performance Charts**: Line and bar graphs with theme-aware colors
- **Match Log Table**: Sortable, filterable, with export capability

### 🎯 Advanced Features
- **Half-Step Rating System**: 1.0 to 10.0 with 0.5 increments
- **Multi-Position Selection**: Colored chips with optional minute ranges
- **Goal Involvement Calculation**: Automatic percentage calculation
- **Photo Upload**: Drag & drop player photo (JPG/PNG, max 2MB)
- **Positive Values Only**: All numeric inputs validated
- **Auto-Calculations**: Player involvements, percentages, per-90 stats

### 💾 Data Management
- LocalStorage persistence for all data
- Add new teams on-the-fly
- Match data with comprehensive statistics
- Video URL storage for match highlights

## 🎨 Design System

### Colors
- **Primary**: `#FDD835` (Gold)
- **Dark Background**: `#0E0E10`
- **Light Background**: `#FAFAFA`
- **Corners**: 20px for cards, 12px for inputs/buttons
- **Shadows**: Theme-aware with gold glow on hover

### Typography
- **English**: Inter
- **Hebrew**: Assistant / Heebo
- **Responsive**: Default HTML element sizing

## 🚀 Quick Start

1. **Toggle Theme**: Click sun/moon icon in top-right header
2. **Switch Language**: Click 🌍 dropdown and select your preferred language (English, Hebrew, Portuguese, or Spanish)
3. **Upload Photo**: Drag & drop photo onto player profile circle
4. **Add Match**: Click the "+" floating button (bottom-right)
5. **View Stats**: Dashboard shows all KPIs and performance trends

## 📱 Components

### Main Pages
- **Dashboard**: Season overview with KPIs and charts
- **Match Log**: Detailed table of all matches
- **Match Details**: Individual match analysis
- **Analysis & Drills**: Performance insights and training plans
- **Data Entry**: Sliding panel form for new matches
- **Settings**: Theme and display preferences

### Specialized Components
- **InvolvementKPICard**: Special card showing goal involvement percentage
- **RatingSelector**: Half-step rating input with star visualization
- **PositionChipSelector**: Multi-select positions with colored chips
- **PlayerProfile**: Photo upload with player info display

## 🔢 Key Metrics

### Goal Involvement %
**Formula**: `(Player Involvements ÷ Team Goals While On Pitch) × 100`

**Color Coding**:
- ≥70% = Green (excellent)
- 40-69% = Yellow (good)
- <40% = Red (needs improvement)

### Per-90 Stats
- **G+A per 90**: Goals + Assists normalized to 90 minutes
- **Turnovers/90**: Ball losses per full match equivalent

## 📝 Data Entry Fields

### Required
- Date
- Opponent (dropdown with add new team option)
- Rating (1-10, half steps)
- Position(s) played

### Optional
- Competition type, Home/Away
- Final score, Match result
- On/Off minutes
- Goals, Assists, Recoveries, Turnovers
- Team goals while on pitch
- Match notes, Video URL

### Auto-Calculated
- Player involvements (goals + assists)
- Involvement percentage
- Result (from final score if not manually set)

## 🎯 Position System

### Categories & Colors
- **Attack** (Red): ST, LW, RW
- **Midfield** (Yellow): CAM, CM, CDM
- **Defense** (Blue): LB, RB, CB
- **Goalkeeper** (Gray): GK

### Multi-Position Support
Players can be assigned multiple positions per match with optional minute ranges (e.g., "LW 1-45', ST 46-90'")

## 🔐 Privacy & Storage

- **100% Client-Side**: No external API calls
- **LocalStorage Only**: All data stays on your device
- **No PII Collection**: Designed for performance data only
- **Export Control**: User manages data export

## 🛠 Technical Stack

- **React** with TypeScript
- **Tailwind CSS** v4.0
- **Shadcn/UI** components
- **Recharts** for data visualization
- **Lucide React** for icons
- **Context API** for state management

## 📚 Documentation

See `OR_BENDA_SYSTEM_DOCUMENTATION.md` for complete technical documentation including:
- Detailed feature descriptions
- Component architecture
- Data structures and calculations
- Design system specifications
- Developer guidelines

## 🎓 Usage Tips

### For Coaches
- Track player development across the season
- Identify performance patterns and trends
- Compare ratings and involvement across matches
- Store video highlights for review sessions

### For Analysts
- Calculate advanced metrics (per-90 stats)
- Analyze position-specific performance
- Export data for further analysis
- Monitor goal involvement contributions

### For Players
- Visualize performance progression
- Set improvement goals based on data
- Track versatility across positions
- Review match notes and feedback

## 🌟 Highlights

✨ **Dual Theme**: Seamless dark/light mode switching with premium gold design
🌍 **Multilingual**: Full support for English, Hebrew, Portuguese, and Spanish with RTL
📊 **8 KPI Cards**: Comprehensive performance metrics
⚽ **Goal Involvement**: Unique percentage-based tracking
🎯 **Half-Step Ratings**: Precise 0.5 increment ratings
🏃 **Multi-Position**: Track versatility with chips
📸 **Photo Upload**: Drag & drop player photos
📈 **Smart Charts**: Theme-aware visualizations
💾 **Auto-Save**: LocalStorage persistence
🎨 **Modern Design**: 20px corners, gold accents, smooth animations

---

**OR BENDA Performance Tracker** - Transforming football performance analysis through data-driven insights. 🏆
