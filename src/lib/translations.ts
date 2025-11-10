export type Language = 'en' | 'he' | 'pt' | 'es';

export const translations = {
  en: {
    // Header
    languageToggle: 'EN 🇺🇸 / HE 🇮🇱',
    themeToggle: 'Toggle Theme',
    editMode: 'Edit Mode',
    viewMode: 'View Mode',
    
    // Sidebar
    appTitle: 'OR BENDA',
    appSubtitle: 'Performance Dashboard',
    nav: {
      dashboard: 'Dashboard',
      matchLog: 'Match Log',
      matchDetails: 'Match Details',
      analysisDrills: 'Analysis & Drills',
      dataEntry: 'Data Entry',
      settings: 'Settings'
    },
    
    // Player Profile
    playerProfile: {
      uploadPhoto: 'Upload Player Photo',
      dragDropHint: 'Drag & drop or click to upload',
      photoHint: 'JPG/PNG, max 2MB',
      team: 'Team:',
      season: 'Season:',
      position: 'Striker / Left Wing',
      jerseyNumber: '#10',
      currentTeam: 'Maccabi Haifa',
      nationality: '🇮🇱',
      matches: 'Matches',
      avgRating: 'Avg Rating',
      goals: 'Goals'
    },
    
    // Season & Club Management
    seasonManagement: 'Season Management',
    clubManagement: 'Club Management',
    currentSeason: 'Current Season:',
    currentClub: 'Current Club:',
    selectSeason: 'Select Season',
    selectClub: 'Select Club',
    addNewSeason: '+ Add New Season',
    addNewClub: '+ Add New Club',
    editSeason: 'Edit Season',
    editClub: 'Edit Club',
    deleteSeason: 'Delete Season',
    deleteClub: 'Delete Club',
    seasonName: 'Season Name',
    clubName: 'Club Name',
    clubLogo: 'Club Logo',
    clubColor: 'Club Accent Color',
    periodFrom: 'Period From',
    periodTo: 'Period To',
    totalGames: 'Total Games',
    compareSeasons: 'Compare Seasons',
    seasonComparison: 'Season Comparison',
    
    // Dashboard
    seasonDashboard: 'Season Dashboard 2024/25 — OR BENDA',
    filters: {
      season: 'Season 2024/25',
      allCompetitions: 'All Competitions',
      allPositions: 'All Positions'
    },
    kpis: {
      minutesPlayed: 'Minutes Played',
      goals: 'Goals',
      assists: 'Assists',
      goalsAssistsPer90: 'G+A per 90',
      recoveries: 'Recoveries',
      turnoversPer90: 'Turnovers/90',
      netPossessionImpact: 'Net Possession Impact',
      avgRating: 'Avg Match Rating',
      involvement: 'Goal Involvement %',
      involvementTooltip: 'Average percentage of team goals OR was involved in per match while on the pitch'
    },
    involvementCard: {
      teamGoals: 'Team Goals While On Pitch',
      playerInvolvements: "OR's Involvements",
      percentage: 'Involvement %',
      seasonAverage: 'Season Average',
      matchesCalculated: 'Matches calculated',
      noData: 'No data for season/filter',
      basedOnMatches: 'Based on',
      matchesWithTeamGoals: 'matches (team scored while player was on the field)',
      noTeamGoalsData: 'No data (team did not score while player was on the field).',
      includesOnlyTeamGoals: 'Includes only matches where the team scored while the player was on the pitch.'
    },
    charts: {
      performanceTrend: 'Performance Trend',
      goalsAssists: 'Goals & Assists',
      rating: 'Rating',
      involvementPercent: 'Involvement %'
    },
    topScorers: 'Top Scorers',
    
    // Match Log
    matchLogTitle: 'Match Log',
    editMatchData: 'Edit Match Data',
    columns: {
      date: 'Date',
      club: 'Club',
      minutesPlayed: 'Minutes Played',
      opponent: 'Opponent',
      homeAway: 'H/A',
      type: 'Type',
      finalScore: 'Final Score',
      result: 'Result',
      minutes: 'Minutes',
      positions: 'Positions',
      goals: 'Goals',
      assists: 'Assists',
      recoveries: 'Recoveries',
      turnovers: 'Turnovers',
      rating: 'Rating',
      involvementPct: 'Involvement %',
      notes: 'Notes',
      video: '🎥'
    },
    
    // Match Details
    matchDetailsTitle: 'Match Details',
    result: {
      win: 'Win',
      draw: 'Draw',
      loss: 'Loss'
    },
    tabs: {
      timeline: 'Timeline & Events',
      notes: 'Notes & Comments',
      videoHighlights: 'Video Highlights',
      analysis: 'Analysis & Drills'
    },
    
    // Data Entry
    dataEntryTitle: 'Add New Match Data',
    formLabels: {
      club: 'Club',
      date: 'Date',
      competitionType: 'Competition Type',
      homeAway: 'Home/Away',
      opponent: 'Opponent',
      finalScore: 'Final Score (e.g., 2-1)',
      result: 'Match Result',
      minutesPlayed: 'Minutes Played',
      onMinute: 'On Minute',
      offMinute: 'Off Minute',
      positions: 'Position(s) Played',
      matchRating: 'Match Rating (1-10, half steps)',
      goals: 'Goals',
      assists: 'Assists',
      teamGoalsWhileOnPitch: 'Team Goals While On Pitch',
      playerInvolvements: 'Player Involvements (Goals + Assists)',
      recoveries: 'Recoveries',
      turnovers: 'Turnovers',
      playerNotes: 'Player Notes',
      matchNotes: 'Match Notes',
      videoUrl: 'Video URL (optional)'
    },
    buttons: {
      saveMatchData: 'Save Match Data',
      addAnalysisItem: 'Add Analysis Item',
      addDrill: 'Add Drill',
      cancel: 'Cancel',
      addNewTeam: '+ Add New Team'
    },
    placeholders: {
      selectClub: 'Select club',
      selectTeam: 'Select opponent team',
      selectPosition: 'Select position(s)',
      selectResult: 'Select match result',
      selectRating: 'Select rating',
      newTeamName: 'Enter new team name',
      typeToSearch: 'Type to search or add new...',
      enterScore: '2-1',
      enterVideoUrl: 'https://...'
    },
    
    // Analysis & Drills
    analysisDrillsTitle: 'Analysis & Drills',
    analysisItems: 'Analysis Items',
    linkedDrills: 'Linked Drills',
    analysisColumns: {
      category: 'Category',
      topic: 'Topic',
      detail: 'Detail',
      priority: 'Priority',
      status: 'Status',
      clip: 'Clip 🎥',
      timestamp: 'Timestamp'
    },
    drillColumns: {
      drill: 'Drill',
      objective: 'Objective',
      plan: 'Plan',
      resources: 'Resources',
      progressNote: 'Progress Note',
      status: 'Status',
      video: 'Drill Video',
      videoDescription: 'Description',
      uploadVideo: 'Upload Drill Video or Paste YouTube Link',
      uploadVideoButton: 'Upload Video',
      pasteYouTube: 'Paste YouTube Link',
      videoType: 'Video Type',
      localUpload: 'Local Upload',
      youtubeLink: 'YouTube Link',
      watchVideo: 'Watch Video',
      externalLink: 'External Resource Link',
      externalLinkPlaceholder: 'Add external link (training article, shared doc, or reference page)',
      viewResource: 'View Resource',
      media: 'Media 🎥/🔗'
    },
    
    // Settings
    settingsTitle: 'Settings',
    languageDisplaySettings: 'Language & Display Settings',
    themeSettings: 'Theme Settings',
    saveAsDefault: 'Save as Default',
    
    // Common
    home: 'Home',
    away: 'Away',
    search: 'Search...',
    filter: 'Filter',
    export: 'Export',
    
    // Messages
    messages: {
      matchSaved: 'Match saved successfully!',
      teamAdded: 'New team added successfully!',
      clubAdded: 'New club added successfully!',
      fillRequired: 'Please fill in all required fields',
      noMatches: 'No matches available',
      positiveValuesOnly: 'Only positive values are allowed',
      matchDateOutsideClubPeriod: 'Warning: Match date is outside the club period. Update club dates or select a different club.',
      selectClubFirst: 'Please select a club first'
    },
    
    // Help text
    helpText: {
      resultOptional: 'Optional - calculated from final score if not provided',
      halfStepRating: 'Use half steps (e.g., 7.5, 8.0, 8.5)',
      involvementCalculation: 'Automatically calculated from goals and assists'
    },
    
    // Tooltips
    tooltips: {
      // KPI Tooltips
      minutesPlayed: 'Total number of minutes the player was on the field during all matches',
      goals: 'Total number of goals scored by the player',
      assists: 'Total number of assists - passes that directly led to a goal',
      goalsAssistsPer90: 'Average goals and assists per full 90-minute match',
      recoveries: 'Number of times the player won back possession of the ball',
      turnoversPer90: 'Average number of times the player lost possession per 90 minutes',
      avgRating: 'Average match rating across all games (1-10 scale)',
      involvement: 'Percentage of team goals the player contributed to (goals + assists) while on the pitch',
      
      // Form Field Tooltips
      dateField: 'Select the date when the match was played',
      competitionType: 'Choose the type of competition (League, Cup, European, Friendly)',
      homeAway: 'Was this a home or away match?',
      opponent: 'Select the opposing team from the list or add a new team',
      finalScore: 'Enter the final score in format: 2-1 (your team first if home)',
      result: 'Match outcome - will be calculated automatically from the score if not selected',
      minutesPlayed: 'How many minutes did the player play in this match?',
      onMinute: 'At what minute did the player enter the game? (0 if started)',
      offMinute: 'At what minute did the player leave the game? (90+ if finished)',
      positions: 'Select all positions the player played during the match',
      matchRating: 'Rate the player\'s performance from 1 (poor) to 10 (excellent)',
      goalsField: 'Number of goals scored by the player in this match',
      assistsField: 'Number of assists - passes that led directly to goals',
      teamGoals: 'How many goals did the team score while this player was on the pitch?',
      playerInvolvements: 'Goals + Assists by the player (calculated automatically)',
      recoveries: 'Number of times the player won back the ball',
      turnovers: 'Number of times the player lost possession',
      matchNotes: 'Add any observations, strengths, or areas for improvement',
      videoUrl: 'Link to match highlights or full game video (optional)',
      
      // Match Log Column Tooltips
      dateColumn: 'Date the match was played',
      minutesPlayedColumn: 'Total minutes the player spent on the field in this match',
      opponentColumn: 'The team played against',
      homeAwayColumn: 'Home (H) or Away (A) match',
      resultColumn: 'Final score and match outcome (Win/Draw/Loss)',
      positionsColumn: 'Position(s) played during the match',
      goalsColumn: 'Goals scored by the player',
      assistsColumn: 'Assists provided by the player',
      ratingColumn: 'Match performance rating (1-10)',
      involvementColumn: 'Percentage of team goals the player was involved in',
      notesColumn: 'Match observations and comments',
      videoColumn: 'Video highlights available',
      
      // Analysis & Drills Tooltips
      categoryAnalysis: 'Performance category: Attacking, Defending, Technical, or Tactical',
      topicAnalysis: 'Specific skill or situation being analyzed',
      detailAnalysis: 'Detailed observations and notes',
      priorityAnalysis: 'How important is this area? High/Medium/Low',
      statusAnalysis: 'Progress status: Pending, In Progress, or Completed',
      clipAnalysis: 'Video clip available for review',
      timestampAnalysis: 'Time in match when this occurred',
      
      drillName: 'Name of the training drill or exercise',
      drillObjective: 'What skill or aspect this drill aims to improve',
      drillPlan: 'Training frequency and duration',
      drillResources: 'Equipment and materials needed',
      drillProgress: 'Current progress and notes on improvement',
      drillStatus: 'Drill status: Planned, Active, or Completed',
      
      // Position Tooltips
      ST: 'Striker - Main goal scorer, positioned centrally up front',
      LW: 'Left Winger - Attacks from the left flank',
      RW: 'Right Winger - Attacks from the right flank',
      CAM: 'Central Attacking Midfielder - Creates chances behind the striker',
      CM: 'Central Midfielder - Controls the midfield, both attack and defense',
      CDM: 'Defensive Midfielder - Shields the defense, breaks up opponent attacks',
      LB: 'Left Back - Defends the left side, supports attacks',
      RB: 'Right Back - Defends the right side, supports attacks',
      CB: 'Center Back - Main defender in the center',
      GK: 'Goalkeeper - Prevents goals, last line of defense'
    },
    
    // Positions
    positions: {
      ST: 'Striker',
      LW: 'Left Wing',
      RW: 'Right Wing',
      CAM: 'Attacking Mid',
      CM: 'Central Mid',
      CDM: 'Defensive Mid',
      LB: 'Left Back',
      RB: 'Right Back',
      CB: 'Center Back',
      GK: 'Goalkeeper'
    }
  },
  
  he: {
    // Header
    languageToggle: '🇮🇱 HE / 🇺🇸 EN',
    themeToggle: 'החלף ערכת נושא',
    editMode: 'מצב עריכה',
    viewMode: 'מצב תצוגה',
    
    // Sidebar
    appTitle: 'אור בנדה',
    appSubtitle: 'דשבורד ביצועים',
    nav: {
      dashboard: 'לוח בקרה',
      matchLog: 'רשימת משחקים',
      matchDetails: 'פרטי משחק',
      analysisDrills: 'אנליזה ותרגילים',
      dataEntry: 'הזנת נתונים',
      settings: 'הגדרות'
    },
    
    // Player Profile
    playerProfile: {
      uploadPhoto: 'העלאת תמונת שחקן',
      dragDropHint: 'גרור ושחרר או לחץ להעלאה',
      photoHint: 'JPG/PNG, מקסימום 2MB',
      team: 'קבוצה:',
      season: 'עונה:',
      position: 'חלוץ / אגף שמאל',
      jerseyNumber: '#10',
      currentTeam: 'מכבי חיפה',
      nationality: '🇮🇱',
      matches: 'משחקים',
      avgRating: 'ציון ממוצע',
      goals: 'שערים'
    },
    
    // Season & Club Management
    seasonManagement: 'ניהול עונות',
    clubManagement: 'ניהול מועדונים',
    currentSeason: 'עונה נוכחית:',
    currentClub: 'מועדון נוכחי:',
    selectSeason: 'בחר עונה',
    selectClub: 'בחר מועדון',
    addNewSeason: '+ הוסף עונה חדשה',
    addNewClub: '+ הוסף מועדון חדש',
    editSeason: 'ערוך עונה',
    editClub: 'ערוך מועדון',
    deleteSeason: 'מחק עונה',
    deleteClub: 'מחק מועדון',
    seasonName: 'שם העונה',
    clubName: 'שם המועדון',
    clubLogo: 'לוגו המועדון',
    clubColor: 'צבע הדגשה של המועדון',
    periodFrom: 'תקופה מ-',
    periodTo: 'תקופה עד',
    totalGames: 'סך משחקים',
    compareSeasons: 'השווה עונות',
    seasonComparison: 'השוואת עונות',
    
    // Dashboard
    seasonDashboard: 'דשבורד עונה 2024/25 — אור בנדה',
    filters: {
      season: 'עונה 2024/25',
      allCompetitions: 'כל התחרויות',
      allPositions: 'כל התפקידים'
    },
    kpis: {
      minutesPlayed: 'דקות משחק',
      goals: 'שערים',
      assists: 'בישולים',
      goalsAssistsPer90: 'שערים+בישולים/90',
      recoveries: 'כיבושים',
      turnoversPer90: 'איבודים/90',
      netPossessionImpact: 'השפעת החזקה נטו',
      avgRating: 'ציון מש��ק ממוצע',
      involvement: 'מעורבות בשערים %',
      involvementTooltip: 'אחוז המעורבות הממוצע של השחקן בשערי הקבוצה בזמן שהיה על המגרש, לכל המשחקים בעונה'
    },
    involvementCard: {
      teamGoals: 'שערי הקבוצה במגרש',
      playerInvolvements: 'מעורבויות של אור',
      percentage: 'מעורבות %',
      seasonAverage: 'ממוצע עונתי',
      matchesCalculated: 'משחקים מחושבים',
      noData: 'אין נתונים לעונה/מסנן',
      basedOnMatches: 'מבוסס על',
      matchesWithTeamGoals: 'משחקים (הקבוצה כבשה בזמן שהשחקן היה במגרש)',
      noTeamGoalsData: 'אין נתונים (הקבוצה לא כבשה בזמן שהשחקן היה במגרש).',
      includesOnlyTeamGoals: 'כולל רק משחקים שבהם הקבוצה כבשה בזמן שהשחקן היה במגרש.'
    },
    charts: {
      performanceTrend: 'מגמת ביצועים',
      goalsAssists: 'שערים ובישולים',
      rating: 'ציון',
      involvementPercent: 'מעורבות %'
    },
    topScorers: 'כובשים מובילים',
    
    // Match Log
    matchLogTitle: 'רשימת משחקים',
    editMatchData: 'ערוך נתוני משחק',
    columns: {
      date: 'תאריך',
      club: 'קבוצה',
      minutesPlayed: 'דקות משחק',
      opponent: 'יריבה',
      homeAway: 'בית/חוץ',
      type: 'סוג',
      finalScore: 'תוצאה',
      result: 'תוצאה',
      minutes: 'דקות',
      positions: 'תפקידים',
      goals: 'שערים',
      assists: 'בישולים',
      recoveries: 'כיבושים',
      turnovers: 'איבודים',
      rating: 'ציון',
      involvementPct: 'מעורבות %',
      notes: 'הערות',
      video: '🎥'
    },
    
    // Match Details
    matchDetailsTitle: 'פרטי משחק',
    result: {
      win: 'ניצחון',
      draw: 'תיקו',
      loss: 'הפסד'
    },
    tabs: {
      timeline: 'ציר זמן ואירועים',
      notes: 'הערות ותגובות',
      videoHighlights: 'קטעי וידאו',
      analysis: 'אנליזה ותרגילים'
    },
    
    // Data Entry
    dataEntryTitle: 'הוסף נתוני משחק חדשים',
    formLabels: {
      club: 'קבוצה',
      date: 'תאריך',
      competitionType: 'סוג תחרות',
      homeAway: 'בית/חוץ',
      opponent: 'יריבה',
      finalScore: 'תוצאה סופית (לדוגמה: 2-1)',
      result: 'תוצאת משחק',
      minutesPlayed: 'דקות משחק',
      onMinute: 'נכנס בדקה',
      offMinute: 'יצא בדקה',
      positions: 'תפקיד(ים) ששיחק',
      matchRating: 'ציון משחק (1-10, חצי נקודות)',
      goals: 'שערים',
      assists: 'בישולים',
      teamGoalsWhileOnPitch: 'שערי הקבוצה במגרש',
      playerInvolvements: 'מעורבויות שחקן (שערים + בישולים)',
      recoveries: 'כיבושים',
      turnovers: 'איבודים',
      playerNotes: 'הערות שחקן',
      matchNotes: 'הערות משחק',
      videoUrl: 'קישור לוידאו (אופציונלי)'
    },
    buttons: {
      saveMatchData: 'שמור נתוני משחק',
      addAnalysisItem: 'הוסף פריט אנליזה',
      addDrill: 'הוסף תרגיל',
      cancel: 'ביטול',
      addNewTeam: '+ הוסף קבוצה חדשה'
    },
    placeholders: {
      selectClub: 'בחר קבוצה',
      selectTeam: 'בחר קבוצה יריבה',
      selectPosition: 'בחר תפקיד(ים)',
      selectResult: 'בחר תוצאת משחק',
      selectRating: 'בחר ציון',
      newTeamName: 'הכנס שם קבוצה חדשה',
      typeToSearch: 'הקלד לחיפוש או הוסף חדש...',
      enterScore: '2-1',
      enterVideoUrl: 'https://...'
    },
    
    // Analysis & Drills
    analysisDrillsTitle: 'אנליזה ותרגילים',
    analysisItems: 'פריטי אנליזה',
    linkedDrills: 'תרגילים מקושרים',
    analysisColumns: {
      category: 'קטגוריה',
      topic: 'נושא',
      detail: 'תיאור',
      priority: 'עדיפות',
      status: 'סטטוס',
      clip: '🎥 קליפ',
      timestamp: 'זמן'
    },
    drillColumns: {
      drill: 'תרגיל',
      objective: 'מטרה',
      plan: 'תכנון',
      resources: 'משאבים',
      progressNote: 'הערת התקדמות',
      status: 'מצב',
      video: 'סרטון תרגיל',
      videoDescription: 'תיאור',
      uploadVideo: 'העלה סרטון תרגיל או הדבק קישור YouTube',
      uploadVideoButton: 'העלה סרטון',
      pasteYouTube: 'הדבק קישור YouTube',
      videoType: 'סוג סרטון',
      localUpload: 'העלאה מקומית',
      youtubeLink: 'קישור YouTube',
      watchVideo: 'צפה בסרטון',
      externalLink: 'קישור למשאב חיצוני',
      externalLinkPlaceholder: 'הוסף קישור חיצוני (מאמר אימון, מסמך משותף או עמוד עזר)',
      viewResource: 'צפה במשאב',
      media: '🎥/🔗 מדיה'
    },
    
    // Settings
    settingsTitle: 'הגדרות',
    languageDisplaySettings: 'שפה ותצוגה',
    themeSettings: 'הגדרות ערכת נושא',
    saveAsDefault: 'שמור כברירת מחדל',
    
    // Common
    home: 'בית',
    away: 'חוץ',
    search: 'חיפוש...',
    filter: 'סינון',
    export: 'ייצוא',
    
    // Messages
    messages: {
      matchSaved: 'המשחק נשמר בהצלחה!',
      teamAdded: 'קבוצה חדשה נוספה בהצלחה!',
      clubAdded: 'מועדון חדש נוס�� בהצלחה!',
      fillRequired: 'נא למלא את כל השדות הנדרשים',
      noMatches: 'אין משחקים זמינים',
      positiveValuesOnly: 'רק ערכים חיוביים מותרים',
      matchDateOutsideClubPeriod: 'אזהרה: תאריך המשחק מחוץ לתקופת המועדון. עדכן תאריכי מועדון או בחר מועדון אחר.',
      selectClubFirst: 'נא לבחור מועדון תחילה'
    },
    
    // Help text
    helpText: {
      resultOptional: 'אופציונלי - מחושב מהתוצאה הסופית אם לא מסופק',
      halfStepRating: 'השתמש בחצאי נקודות (לדוגמה: 7.5, 8.0, 8.5)',
      involvementCalculation: 'מחושב אוטומטית משערים ובישולים'
    },
    
    // Tooltips
    tooltips: {
      // KPI Tooltips
      minutesPlayed: 'סך כל הדקות שהשחקן שיחק בכל המשחקים',
      goals: 'סך כל השערים שהשחקן כבש',
      assists: 'סך כל הבישולים - מסירות שהובילו ישירות לשער',
      goalsAssistsPer90: 'ממוצע שערים ובישולים ל-90 דקות משחק',
      recoveries: 'מספר הפעמים שהשחקן כבש את הכדור',
      turnoversPer90: 'ממוצע מספר הפעמים שהשחקן איבד את הכדור ל-90 דקות',
      avgRating: 'ממוצע ציון המשחק בכל המשחקים (סולם 1-10)',
      involvement: 'אחוז המעורבות הממוצע של השחקן בשערי הקבוצה בזמן שהיה על המגרש - מחושב כממוצע לכל משחק בעונה',
      
      // Form Field Tooltips
      dateField: 'בחר את התאריך בו נערך המשחק',
      competitionType: 'בחר את סוג התחרות (ליגה, גביע, אירופאי, ידידות)',
      homeAway: 'האם זה היה משחק בית או חוץ?',
      opponent: 'בחר את הקבוצה היריבה מהרשימה או הוסף קבוצה חדשה',
      finalScore: 'הכנס את התוצאה הסופית בפורמט: 2-1 (הקבוצה שלך קודם אם בית)',
      result: 'תוצאת המשחק - תחושב אוטומטית מהתוצאה אם לא תבחר',
      minutesPlayed: 'כמה דקות השחקן שיחק במשחק זה?',
      onMinute: 'באיזו דקה השחקן נכנס למשחק? (0 אם התחיל)',
      offMinute: 'באיזו דקה השחקן יצא מהמשחק? (90+ אם סיים)',
      positions: 'בחר את כל התפקידים שהשחקן מילא במהלך המשחק',
      matchRating: 'דרג את ביצועי השחקן מ-1 (גרוע) עד 10 (מצוין)',
      goalsField: 'מספר השערים שהשחקן כבש במשחק זה',
      assistsField: 'מספר הבישולים - מסירות שהובילו ישירות לשערים',
      teamGoals: 'כמה שערים הקבוצה כבשה בזמן שהשחקן היה במגרש?',
      playerInvolvements: 'שערים + בישולים של השחקן (מחושב אוטומטית)',
      recoveries: 'מספר הפעמים שהשחקן כבש בחזרה את הכדור',
      turnovers: 'מספר הפעמים שהשחקן איבד את החזקה',
      matchNotes: 'הוסף הערות, נקודות חזקות או תחומים לשיפור',
      videoUrl: 'קישור לתקציר המשחק או משחק מלא (אופציונלי)',
      
      // Match Log Column Tooltips
      dateColumn: 'תאריך בו נערך המשחק',
      minutesPlayedColumn: 'סך הדקות שהשחקן שיחק במשחק זה',
      opponentColumn: 'הקבוצה מולה שיחקו',
      homeAwayColumn: 'משחק בית (ב) או חוץ (ח)',
      resultColumn: 'תוצאה סופית ותוצאת המשחק (ניצחון/תיקו/הפסד)',
      positionsColumn: 'תפקיד(ים) שהשחקן מילא במשחק',
      goalsColumn: 'שערים שהשחקן כבש',
      assistsColumn: 'בישולים שהשחקן סיפק',
      ratingColumn: 'ציון ביצועי משחק (1-10)',
      involvementColumn: 'אחוז שערי הקבוצה שהשחקן היה מעורב בהם',
      notesColumn: 'הערות ותצפיות על המשחק',
      videoColumn: 'תקציר וידאו זמין',
      
      // Analysis & Drills Tooltips
      categoryAnalysis: 'קטגוריית ביצועים: התקפה, הגנה, טכני, או טקטי',
      topicAnalysis: 'כישור ספציפי או מצב שמנותח',
      detailAnalysis: 'תצפיות והערות מפורטות',
      priorityAnalysis: 'כמה חשוב תחום זה? גבוהה/בינונית/נמוכה',
      statusAnalysis: 'סטטוס התקדמות: ממתין, בתהליך, או הושלם',
      clipAnalysis: 'קליפ וידאו זמין לצפייה',
      timestampAnalysis: 'זמן במשחק בו זה התרחש',
      
      drillName: 'שם תרגיל האימון',
      drillObjective: 'איזה כישור או היבט התרגיל נועד לשפר',
      drillPlan: 'תדירות ומשך האימון',
      drillResources: 'ציוד וחומרים נדרשים',
      drillProgress: 'התקדמות נוכחית והערות על שיפור',
      drillStatus: 'סטטוס תרגיל: מתוכנן, פעיל, או הושלם',
      
      // Position Tooltips
      ST: 'חלוץ - כובש שערים ראשי, ממוקם במרכז החזית',
      LW: 'אגף שמאל - תוקף מהאגף השמאלי',
      RW: 'אגף ימין - תוקף מהאגף הימני',
      CAM: 'קשר התקפי מרכזי - יוצר הזדמנויות מאחורי החלוץ',
      CM: 'קשר מרכזי - שולט באמצע, גם התקפה וגם הגנה',
      CDM: 'קשר הגנתי - מגן על ההגנה, מפריע להתקפות היריבה',
      LB: 'בלם שמאלי - מגן בצד שמאל, תומך בהתקפות',
      RB: 'בלם ימני - מגן בצד ימין, תומך בהתקפות',
      CB: 'מגן מרכזי - מגן ראשי במרכז',
      GK: 'שוער - מונע שערים, קו הגנה אחרון'
    },
    
    // Positions
    positions: {
      ST: 'חלוץ',
      LW: 'אגף שמאל',
      RW: 'אגף ימין',
      CAM: 'קשר התקפי',
      CM: 'קשר מרכזי',
      CDM: 'קשר הגנתי',
      LB: 'בלם שמאל',
      RB: 'בלם ימין',
      CB: 'מגן',
      GK: 'שוער'
    }
  },
  
  pt: {
    // Header
    languageToggle: 'Idioma',
    themeToggle: 'Alternar Tema',
    editMode: 'Modo de Edição',
    viewMode: 'Modo de Visualização',
    
    // Sidebar
    appTitle: 'OR BENDA',
    appSubtitle: 'Painel de Desempenho',
    nav: {
      dashboard: 'Painel',
      matchLog: 'Registro de Jogos',
      matchDetails: 'Detalhes do Jogo',
      analysisDrills: 'Análise e Treinos',
      dataEntry: 'Entrada de Dados',
      settings: 'Configurações'
    },
    
    // Player Profile
    playerProfile: {
      uploadPhoto: 'Carregar Foto do Jogador',
      dragDropHint: 'Arraste e solte ou clique para carregar',
      photoHint: 'JPG/PNG, máx 2MB',
      team: 'Equipe:',
      season: 'Temporada:',
      position: 'Atacante / Ponta Esquerda',
      jerseyNumber: '#10',
      currentTeam: 'Maccabi Haifa',
      nationality: '🇮🇱',
      matches: 'Jogos',
      avgRating: 'Nota Média',
      goals: 'Gols'
    },
    
    // Season & Club Management
    seasonManagement: 'Gestão de Temporadas',
    clubManagement: 'Gestão de Clubes',
    currentSeason: 'Temporada Atual:',
    currentClub: 'Clube Atual:',
    selectSeason: 'Selecionar Temporada',
    selectClub: 'Selecionar Clube',
    addNewSeason: '+ Adicionar Nova Temporada',
    addNewClub: '+ Adicionar Novo Clube',
    editSeason: 'Editar Temporada',
    editClub: 'Editar Clube',
    deleteSeason: 'Excluir Temporada',
    deleteClub: 'Excluir Clube',
    seasonName: 'Nome da Temporada',
    clubName: 'Nome do Clube',
    clubLogo: 'Logo do Clube',
    clubColor: 'Cor de Destaque do Clube',
    periodFrom: 'Período De',
    periodTo: 'Período Até',
    totalGames: 'Total de Jogos',
    compareSeasons: 'Comparar Temporadas',
    seasonComparison: 'Comparação de Temporadas',
    
    // Dashboard
    seasonDashboard: 'Painel da Temporada 2024/25 — OR BENDA',
    filters: {
      season: 'Temporada 2024/25',
      allCompetitions: 'Todas as Competições',
      allPositions: 'Todas as Posições'
    },
    kpis: {
      minutesPlayed: 'Minutos Jogados',
      goals: 'Gols',
      assists: 'Assistências',
      goalsAssistsPer90: 'G+A por 90',
      recoveries: 'Recuperações',
      turnoversPer90: 'Perdas/90',
      netPossessionImpact: 'Impacto Líquido de Posse',
      avgRating: 'Nota Média do Jogo',
      involvement: 'Participação em Gols %',
      involvementTooltip: 'Porcentagem média de participação do jogador nos gols da equipe por partida enquanto estava em campo'
    },
    involvementCard: {
      teamGoals: 'Gols da Equipe em Campo',
      playerInvolvements: 'Participações de OR',
      percentage: 'Participação %',
      seasonAverage: 'Média da Temporada',
      matchesCalculated: 'Jogos calculados',
      noData: 'Sem dados para temporada/filtro',
      basedOnMatches: 'Baseado em',
      matchesWithTeamGoals: 'jogos (equipe marcou enquanto jogador estava em campo)',
      noTeamGoalsData: 'Sem dados (equipe não marcou enquanto jogador estava em campo).',
      includesOnlyTeamGoals: 'Inclui apenas jogos em que a equipe marcou enquanto o jogador estava em campo.'
    },
    charts: {
      performanceTrend: 'Tendência de Desempenho',
      goalsAssists: 'Gols e Assistências',
      rating: 'Nota',
      involvementPercent: 'Participação %'
    },
    topScorers: 'Artilheiros',
    
    // Match Log
    matchLogTitle: 'Registro de Jogos',
    editMatchData: 'Editar Dados do Jogo',
    columns: {
      date: 'Data',
      club: 'Clube',
      minutesPlayed: 'Minutos Jogados',
      opponent: 'Adversário',
      homeAway: 'C/F',
      type: 'Tipo',
      finalScore: 'Placar Final',
      result: 'Resultado',
      minutes: 'Minutos',
      positions: 'Posições',
      goals: 'Gols',
      assists: 'Assistências',
      recoveries: 'Recuperações',
      turnovers: 'Perdas',
      rating: 'Nota',
      involvementPct: 'Participação %',
      notes: 'Notas',
      video: '🎥'
    },
    
    // Match Details
    matchDetailsTitle: 'Detalhes do Jogo',
    result: {
      win: 'Vitória',
      draw: 'Empate',
      loss: 'Derrota'
    },
    tabs: {
      timeline: 'Linha do Tempo e Eventos',
      notes: 'Notas e Comentários',
      videoHighlights: 'Destaques em Vídeo',
      analysis: 'Análise e Treinos'
    },
    
    // Data Entry
    dataEntryTitle: 'Adicionar Novos Dados de Jogo',
    formLabels: {
      club: 'Clube',
      date: 'Data',
      competitionType: 'Tipo de Competição',
      homeAway: 'Casa/Fora',
      opponent: 'Adversário',
      finalScore: 'Placar Final (ex: 2-1)',
      result: 'Resultado do Jogo',
      minutesPlayed: 'Minutos Jogados',
      onMinute: 'Entrou no Minuto',
      offMinute: 'Saiu no Minuto',
      positions: 'Posição(ões) Jogada(s)',
      matchRating: 'Nota do Jogo (1-10, meio ponto)',
      goals: 'Gols',
      assists: 'Assistências',
      teamGoalsWhileOnPitch: 'Gols da Equipe em Campo',
      playerInvolvements: 'Participações do Jogador (Gols + Assistências)',
      recoveries: 'Recuperações',
      turnovers: 'Perdas',
      playerNotes: 'Notas do Jogador',
      matchNotes: 'Notas do Jogo',
      videoUrl: 'URL do Vídeo (opcional)'
    },
    buttons: {
      saveMatchData: 'Salvar Dados do Jogo',
      addAnalysisItem: 'Adicionar Item de Análise',
      addDrill: 'Adicionar Treino',
      cancel: 'Cancelar',
      addNewTeam: '+ Adicionar Nova Equipe'
    },
    placeholders: {
      selectClub: 'Selecionar clube',
      selectTeam: 'Selecionar equipe adversária',
      selectPosition: 'Selecionar posição(ões)',
      selectResult: 'Selecionar resultado do jogo',
      selectRating: 'Selecionar nota',
      newTeamName: 'Digite o nome da nova equipe',
      typeToSearch: 'Digite para buscar ou adicionar novo...',
      enterScore: '2-1',
      enterVideoUrl: 'https://...'
    },
    
    // Analysis & Drills
    analysisDrillsTitle: 'Análise e Treinos',
    analysisItems: 'Itens de Análise',
    linkedDrills: 'Treinos Vinculados',
    analysisColumns: {
      category: 'Categoria',
      topic: 'Tópico',
      detail: 'Detalhe',
      priority: 'Prioridade',
      status: 'Status',
      clip: 'Clipe 🎥',
      timestamp: 'Tempo'
    },
    drillColumns: {
      drill: 'Treino',
      objective: 'Objetivo',
      plan: 'Plano',
      resources: 'Recursos',
      progressNote: 'Nota de Progresso',
      status: 'Status',
      video: 'Vídeo do Treino',
      videoDescription: 'Descrição',
      uploadVideo: 'Carregar Vídeo do Treino ou Colar Link do YouTube',
      uploadVideoButton: 'Carregar Vídeo',
      pasteYouTube: 'Colar Link do YouTube',
      videoType: 'Tipo de Vídeo',
      localUpload: 'Upload Local',
      youtubeLink: 'Link do YouTube',
      watchVideo: 'Assistir Vídeo',
      externalLink: 'Link de Recurso Externo',
      externalLinkPlaceholder: 'Adicionar link externo (artigo de treinamento, documento compartilhado ou página de referência)',
      viewResource: 'Ver Recurso',
      media: 'Mídia 🎥/🔗'
    },
    
    // Settings
    settingsTitle: 'Configurações',
    languageDisplaySettings: 'Idioma e Exibição',
    themeSettings: 'Configurações de Tema',
    saveAsDefault: 'Salvar como Padrão',
    
    // Common
    home: 'Casa',
    away: 'Fora',
    search: 'Buscar...',
    filter: 'Filtrar',
    export: 'Exportar',
    
    // Messages
    messages: {
      matchSaved: 'Jogo salvo com sucesso!',
      teamAdded: 'Nova equipe adicionada com sucesso!',
      clubAdded: 'Novo clube adicionado com sucesso!',
      fillRequired: 'Por favor, preencha todos os campos obrigatórios',
      noMatches: 'Nenhum jogo disponível',
      positiveValuesOnly: 'Apenas valores positivos são permitidos',
      matchDateOutsideClubPeriod: 'Aviso: A data do jogo está fora do período do clube. Atualize as datas do clube ou selecione um clube diferente.',
      selectClubFirst: 'Por favor, selecione um clube primeiro'
    },
    
    // Help text
    helpText: {
      resultOptional: 'Opcional - calculado a partir do placar final se não fornecido',
      halfStepRating: 'Use meio ponto (ex: 7.5, 8.0, 8.5)',
      involvementCalculation: 'Calculado automaticamente a partir de gols e assistências'
    },
    
    // Tooltips
    tooltips: {
      // KPI Tooltips
      minutesPlayed: 'Número total de minutos que o jogador esteve em campo durante todos os jogos',
      goals: 'Número total de gols marcados pelo jogador',
      assists: 'Número total de assistências - passes que levaram diretamente a um gol',
      goalsAssistsPer90: 'Média de gols e assistências por 90 minutos completos',
      recoveries: 'Número de vezes que o jogador recuperou a posse de bola',
      turnoversPer90: 'Média de vezes que o jogador perdeu a posse por 90 minutos',
      avgRating: 'Nota média do jogo em todos os jogos (escala 1-10)',
      involvement: 'Porcentagem de gols da equipe em que o jogador contribuiu (gols + assistências) enquanto estava em campo',
      
      // Form Field Tooltips
      dateField: 'Selecione a data em que o jogo foi disputado',
      competitionType: 'Escolha o tipo de competição (Campeonato, Copa, Europeu, Amistoso)',
      homeAway: 'Este foi um jogo em casa ou fora?',
      opponent: 'Selecione a equipe adversária da lista ou adicione uma nova equipe',
      finalScore: 'Digite o placar final no formato: 2-1 (sua equipe primeiro se em casa)',
      result: 'Resultado do jogo - será calculado automaticamente a partir do placar se não selecionado',
      minutesPlayed: 'Quantos minutos o jogador jogou neste jogo?',
      onMinute: 'Em que minuto o jogador entrou no jogo? (0 se começou)',
      offMinute: 'Em que minuto o jogador saiu do jogo? (90+ se terminou)',
      positions: 'Selecione todas as posições que o jogador jogou durante o jogo',
      matchRating: 'Avalie o desempenho do jogador de 1 (ruim) a 10 (excelente)',
      goalsField: 'Número de gols marcados pelo jogador neste jogo',
      assistsField: 'Número de assistências - passes que levaram diretamente a gols',
      teamGoals: 'Quantos gols a equipe marcou enquanto este jogador estava em campo?',
      playerInvolvements: 'Gols + Assistências pelo jogador (calculado automaticamente)',
      recoveries: 'Número de vezes que o jogador recuperou a bola',
      turnovers: 'Número de vezes que o jogador perdeu a posse',
      matchNotes: 'Adicione observações, pontos fortes ou áreas para melhoria',
      videoUrl: 'Link para destaques do jogo ou jogo completo (opcional)',
      
      // Match Log Column Tooltips
      dateColumn: 'Data em que o jogo foi disputado',
      minutesPlayedColumn: 'Total de minutos que o jogador passou em campo neste jogo',
      opponentColumn: 'A equipe contra a qual jogou',
      homeAwayColumn: 'Jogo em Casa (C) ou Fora (F)',
      resultColumn: 'Placar final e resultado do jogo (Vitória/Empate/Derrota)',
      positionsColumn: 'Posição(ões) jogada(s) durante o jogo',
      goalsColumn: 'Gols marcados pelo jogador',
      assistsColumn: 'Assistências fornecidas pelo jogador',
      ratingColumn: 'Nota de desempenho do jogo (1-10)',
      involvementColumn: 'Porcentagem de gols da equipe em que o jogador esteve envolvido',
      notesColumn: 'Observações e comentários do jogo',
      videoColumn: 'Destaques em vídeo disponíveis',
      
      // Analysis & Drills Tooltips
      categoryAnalysis: 'Categoria de desempenho: Ataque, Defesa, Técnico ou Tático',
      topicAnalysis: 'Habilidade ou situação específica sendo analisada',
      detailAnalysis: 'Observações e notas detalhadas',
      priorityAnalysis: 'Quão importante é esta área? Alta/Média/Baixa',
      statusAnalysis: 'Status de progresso: Pendente, Em Andamento ou Concluído',
      clipAnalysis: 'Clipe de vídeo disponível para revisão',
      timestampAnalysis: 'Tempo no jogo em que isso ocorreu',
      
      drillName: 'Nome do treino ou exercício',
      drillObjective: 'Qual habilidade ou aspecto este treino visa melhorar',
      drillPlan: 'Frequência e duração do treino',
      drillResources: 'Equipamentos e materiais necessários',
      drillProgress: 'Progresso atual e notas sobre melhoria',
      drillStatus: 'Status do treino: Planejado, Ativo ou Concluído',
      
      // Position Tooltips
      ST: 'Atacante - Principal artilheiro, posicionado centralmente à frente',
      LW: 'Ponta Esquerda - Ataca pela faixa esquerda',
      RW: 'Ponta Direita - Ataca pela faixa direita',
      CAM: 'Meio-campista Ofensivo Central - Cria chances atrás do atacante',
      CM: 'Meio-campista Central - Controla o meio-campo, ataque e defesa',
      CDM: 'Meio-campista Defensivo - Protege a defesa, quebra ataques adversários',
      LB: 'Lateral Esquerdo - Defende o lado esquerdo, apoia ataques',
      RB: 'Lateral Direito - Defende o lado direito, apoia ataques',
      CB: 'Zagueiro Central - Principal defensor no centro',
      GK: 'Goleiro - Previne gols, última linha de defesa'
    },
    
    // Positions
    positions: {
      ST: 'Atacante',
      LW: 'Ponta Esquerda',
      RW: 'Ponta Direita',
      CAM: 'Meia Ofensivo',
      CM: 'Meia Central',
      CDM: 'Volante',
      LB: 'Lateral Esquerdo',
      RB: 'Lateral Direito',
      CB: 'Zagueiro',
      GK: 'Goleiro'
    }
  },
  
  es: {
    // Header
    languageToggle: 'Idioma',
    themeToggle: 'Cambiar Tema',
    editMode: 'Modo Edición',
    viewMode: 'Modo Vista',
    
    // Sidebar
    appTitle: 'OR BENDA',
    appSubtitle: 'Panel de Rendimiento',
    nav: {
      dashboard: 'Panel',
      matchLog: 'Registro de Partidos',
      matchDetails: 'Detalles del Partido',
      analysisDrills: 'Análisis y Ejercicios',
      dataEntry: 'Entrada de Datos',
      settings: 'Configuración'
    },
    
    // Player Profile
    playerProfile: {
      uploadPhoto: 'Subir Foto del Jugador',
      dragDropHint: 'Arrastra y suelta o haz clic para subir',
      photoHint: 'JPG/PNG, máx 2MB',
      team: 'Equipo:',
      season: 'Temporada:',
      position: 'Delantero / Extremo Izquierdo',
      jerseyNumber: '#10',
      currentTeam: 'Maccabi Haifa',
      nationality: '🇮🇱',
      matches: 'Partidos',
      avgRating: 'Nota Media',
      goals: 'Goles'
    },
    
    // Season & Club Management
    seasonManagement: 'Gestión de Temporadas',
    clubManagement: 'Gestión de Clubes',
    currentSeason: 'Temporada Actual:',
    currentClub: 'Club Actual:',
    selectSeason: 'Seleccionar Temporada',
    selectClub: 'Seleccionar Club',
    addNewSeason: '+ Añadir Nueva Temporada',
    addNewClub: '+ Añadir Nuevo Club',
    editSeason: 'Editar Temporada',
    editClub: 'Editar Club',
    deleteSeason: 'Eliminar Temporada',
    deleteClub: 'Eliminar Club',
    seasonName: 'Nombre de la Temporada',
    clubName: 'Nombre del Club',
    clubLogo: 'Logo del Club',
    clubColor: 'Color de Acento del Club',
    periodFrom: 'Período Desde',
    periodTo: 'Período Hasta',
    totalGames: 'Total de Partidos',
    compareSeasons: 'Comparar Temporadas',
    seasonComparison: 'Comparación de Temporadas',
    
    // Dashboard
    seasonDashboard: 'Panel de Temporada 2024/25 — OR BENDA',
    filters: {
      season: 'Temporada 2024/25',
      allCompetitions: 'Todas las Competiciones',
      allPositions: 'Todas las Posiciones'
    },
    kpis: {
      minutesPlayed: 'Minutos Jugados',
      goals: 'Goles',
      assists: 'Asistencias',
      goalsAssistsPer90: 'G+A por 90',
      recoveries: 'Recuperaciones',
      turnoversPer90: 'Pérdidas/90',
      netPossessionImpact: 'Impacto Neto de Posesión',
      avgRating: 'Nota Media del Partido',
      involvement: 'Participación en Goles %',
      involvementTooltip: 'Porcentaje promedio de participación del jugador en los goles del equipo por partido mientras estaba en el campo'
    },
    involvementCard: {
      teamGoals: 'Goles del Equipo en Campo',
      playerInvolvements: 'Participaciones de OR',
      percentage: 'Participación %',
      seasonAverage: 'Promedio de Temporada',
      matchesCalculated: 'Partidos calculados',
      noData: 'Sin datos para temporada/filtro',
      basedOnMatches: 'Basado en',
      matchesWithTeamGoals: 'partidos (equipo marcó mientras jugador estaba en campo)',
      noTeamGoalsData: 'Sin datos (equipo no marcó mientras jugador estaba en campo).',
      includesOnlyTeamGoals: 'Incluye solo partidos donde el equipo marcó mientras el jugador estaba en el campo.'
    },
    charts: {
      performanceTrend: 'Tendencia de Rendimiento',
      goalsAssists: 'Goles y Asistencias',
      rating: 'Nota',
      involvementPercent: 'Participación %'
    },
    topScorers: 'Máximos Goleadores',
    
    // Match Log
    matchLogTitle: 'Registro de Partidos',
    editMatchData: 'Editar Datos del Partido',
    columns: {
      date: 'Fecha',
      club: 'Club',
      minutesPlayed: 'Minutos Jugados',
      opponent: 'Rival',
      homeAway: 'L/V',
      type: 'Tipo',
      finalScore: 'Resultado Final',
      result: 'Resultado',
      minutes: 'Minutos',
      positions: 'Posiciones',
      goals: 'Goles',
      assists: 'Asistencias',
      recoveries: 'Recuperaciones',
      turnovers: 'Pérdidas',
      rating: 'Nota',
      involvementPct: 'Participación %',
      notes: 'Notas',
      video: '🎥'
    },
    
    // Match Details
    matchDetailsTitle: 'Detalles del Partido',
    result: {
      win: 'Victoria',
      draw: 'Empate',
      loss: 'Derrota'
    },
    tabs: {
      timeline: 'Línea de Tiempo y Eventos',
      notes: 'Notas y Comentarios',
      videoHighlights: 'Resúmenes en Video',
      analysis: 'Análisis y Ejercicios'
    },
    
    // Data Entry
    dataEntryTitle: 'Añadir Nuevos Datos de Partido',
    formLabels: {
      club: 'Club',
      date: 'Fecha',
      competitionType: 'Tipo de Competición',
      homeAway: 'Local/Visitante',
      opponent: 'Rival',
      finalScore: 'Resultado Final (ej: 2-1)',
      result: 'Resultado del Partido',
      minutesPlayed: 'Minutos Jugados',
      onMinute: 'Entró en el Minuto',
      offMinute: 'Salió en el Minuto',
      positions: 'Posición(es) Jugada(s)',
      matchRating: 'Nota del Partido (1-10, medio punto)',
      goals: 'Goles',
      assists: 'Asistencias',
      teamGoalsWhileOnPitch: 'Goles del Equipo en Campo',
      playerInvolvements: 'Participaciones del Jugador (Goles + Asistencias)',
      recoveries: 'Recuperaciones',
      turnovers: 'Pérdidas',
      playerNotes: 'Notas del Jugador',
      matchNotes: 'Notas del Partido',
      videoUrl: 'URL del Video (opcional)'
    },
    buttons: {
      saveMatchData: 'Guardar Datos del Partido',
      addAnalysisItem: 'Añadir Elemento de Análisis',
      addDrill: 'Añadir Ejercicio',
      cancel: 'Cancelar',
      addNewTeam: '+ Añadir Nuevo Equipo'
    },
    placeholders: {
      selectClub: 'Seleccionar club',
      selectTeam: 'Seleccionar equipo rival',
      selectPosition: 'Seleccionar posición(es)',
      selectResult: 'Seleccionar resultado del partido',
      selectRating: 'Seleccionar nota',
      newTeamName: 'Introducir nombre del nuevo equipo',
      typeToSearch: 'Escribe para buscar o añadir nuevo...',
      enterScore: '2-1',
      enterVideoUrl: 'https://...'
    },
    
    // Analysis & Drills
    analysisDrillsTitle: 'Análisis y Ejercicios',
    analysisItems: 'Elementos de Análisis',
    linkedDrills: 'Ejercicios Vinculados',
    analysisColumns: {
      category: 'Categoría',
      topic: 'Tema',
      detail: 'Detalle',
      priority: 'Prioridad',
      status: 'Estado',
      clip: 'Clip 🎥',
      timestamp: 'Tiempo'
    },
    drillColumns: {
      drill: 'Ejercicio',
      objective: 'Objetivo',
      plan: 'Plan',
      resources: 'Recursos',
      progressNote: 'Nota de Progreso',
      status: 'Estado',
      video: 'Video del Ejercicio',
      videoDescription: 'Descripción',
      uploadVideo: 'Subir Video del Ejercicio o Pegar Enlace de YouTube',
      uploadVideoButton: 'Subir Video',
      pasteYouTube: 'Pegar Enlace de YouTube',
      videoType: 'Tipo de Video',
      localUpload: 'Carga Local',
      youtubeLink: 'Enlace de YouTube',
      watchVideo: 'Ver Video',
      externalLink: 'Enlace de Recurso Externo',
      externalLinkPlaceholder: 'Añadir enlace externo (artículo de entrenamiento, documento compartido o página de referencia)',
      viewResource: 'Ver Recurso',
      media: 'Medios 🎥/🔗'
    },
    
    // Settings
    settingsTitle: 'Configuración',
    languageDisplaySettings: 'Idioma y Visualización',
    themeSettings: 'Configuración de Tema',
    saveAsDefault: 'Guardar como Predeterminado',
    
    // Common
    home: 'Local',
    away: 'Visitante',
    search: 'Buscar...',
    filter: 'Filtrar',
    export: 'Exportar',
    
    // Messages
    messages: {
      matchSaved: '¡Partido guardado con éxito!',
      teamAdded: '¡Nuevo equipo añadido con éxito!',
      clubAdded: '¡Nuevo club añadido con éxito!',
      fillRequired: 'Por favor, completa todos los campos obligatorios',
      noMatches: 'No hay partidos disponibles',
      positiveValuesOnly: 'Solo se permiten valores positivos',
      matchDateOutsideClubPeriod: 'Advertencia: La fecha del partido está fuera del período del club. Actualiza las fechas del club o selecciona un club diferente.',
      selectClubFirst: 'Por favor, selecciona un club primero'
    },
    
    // Help text
    helpText: {
      resultOptional: 'Opcional - calculado a partir del resultado final si no se proporciona',
      halfStepRating: 'Usa medio punto (ej: 7.5, 8.0, 8.5)',
      involvementCalculation: 'Calculado automáticamente a partir de goles y asistencias'
    },
    
    // Tooltips
    tooltips: {
      // KPI Tooltips
      minutesPlayed: 'Número total de minutos que el jugador estuvo en el campo durante todos los partidos',
      goals: 'Número total de goles marcados por el jugador',
      assists: 'Número total de asistencias - pases que llevaron directamente a un gol',
      goalsAssistsPer90: 'Promedio de goles y asistencias por 90 minutos completos',
      recoveries: 'Número de veces que el jugador recuperó la posesión del balón',
      turnoversPer90: 'Promedio de veces que el jugador perdió la posesión por 90 minutos',
      avgRating: 'Nota media del partido en todos los partidos (escala 1-10)',
      involvement: 'Porcentaje de goles del equipo en los que el jugador contribuyó (goles + asistencias) mientras estaba en el campo',
      
      // Form Field Tooltips
      dateField: 'Selecciona la fecha en que se disputó el partido',
      competitionType: 'Elige el tipo de competición (Liga, Copa, Europea, Amistoso)',
      homeAway: '¿Fue este un partido de local o visitante?',
      opponent: 'Selecciona el equipo rival de la lista o añade un nuevo equipo',
      finalScore: 'Introduce el resultado final en formato: 2-1 (tu equipo primero si es local)',
      result: 'Resultado del partido - se calculará automáticamente a partir del marcador si no se selecciona',
      minutesPlayed: '¿Cuántos minutos jugó el jugador en este partido?',
      onMinute: '¿En qué minuto entró el jugador al juego? (0 si comenzó)',
      offMinute: '¿En qué minuto salió el jugador del juego? (90+ si terminó)',
      positions: 'Selecciona todas las posiciones que el jugador jugó durante el partido',
      matchRating: 'Califica el rendimiento del jugador del 1 (malo) al 10 (excelente)',
      goalsField: 'Número de goles marcados por el jugador en este partido',
      assistsField: 'Número de asistencias - pases que llevaron directamente a goles',
      teamGoals: '¿Cuántos goles marcó el equipo mientras este jugador estaba en el campo?',
      playerInvolvements: 'Goles + Asistencias del jugador (calculado automáticamente)',
      recoveries: 'Número de veces que el jugador recuperó el balón',
      turnovers: 'Número de veces que el jugador perdió la posesión',
      matchNotes: 'Añade observaciones, fortalezas o áreas de mejora',
      videoUrl: 'Enlace a los momentos destacados del partido o partido completo (opcional)',
      
      // Match Log Column Tooltips
      dateColumn: 'Fecha en que se disputó el partido',
      minutesPlayedColumn: 'Total de minutos que el jugador pasó en el campo en este partido',
      opponentColumn: 'El equipo contra el que jugó',
      homeAwayColumn: 'Partido de Local (L) o Visitante (V)',
      resultColumn: 'Resultado final y resultado del partido (Victoria/Empate/Derrota)',
      positionsColumn: 'Posición(es) jugada(s) durante el partido',
      goalsColumn: 'Goles marcados por el jugador',
      assistsColumn: 'Asistencias proporcionadas por el jugador',
      ratingColumn: 'Nota de rendimiento del partido (1-10)',
      involvementColumn: 'Porcentaje de goles del equipo en los que el jugador estuvo involucrado',
      notesColumn: 'Observaciones y comentarios del partido',
      videoColumn: 'Resúmenes en video disponibles',
      
      // Analysis & Drills Tooltips
      categoryAnalysis: 'Categoría de rendimiento: Ataque, Defensa, Técnico o Táctico',
      topicAnalysis: 'Habilidad o situación específica que se está analizando',
      detailAnalysis: 'Observaciones y notas detalladas',
      priorityAnalysis: '¿Qué tan importante es esta área? Alta/Media/Baja',
      statusAnalysis: 'Estado de progreso: Pendiente, En Progreso o Completado',
      clipAnalysis: 'Clip de video disponible para revisión',
      timestampAnalysis: 'Tiempo en el partido en que esto ocurrió',
      
      drillName: 'Nombre del ejercicio de entrenamiento',
      drillObjective: 'Qué habilidad o aspecto este ejercicio busca mejorar',
      drillPlan: 'Frecuencia y duración del entrenamiento',
      drillResources: 'Equipamiento y materiales necesarios',
      drillProgress: 'Progreso actual y notas sobre mejora',
      drillStatus: 'Estado del ejercicio: Planificado, Activo o Completado',
      
      // Position Tooltips
      ST: 'Delantero Centro - Máximo goleador, posicionado centralmente al frente',
      LW: 'Extremo Izquierdo - Ataca por la banda izquierda',
      RW: 'Extremo Derecho - Ataca por la banda derecha',
      CAM: 'Mediapunta - Crea oportunidades detrás del delantero',
      CM: 'Centrocampista - Controla el mediocampo, ataque y defensa',
      CDM: 'Pivote Defensivo - Protege la defensa, rompe ataques rivales',
      LB: 'Lateral Izquierdo - Defiende el lado izquierdo, apoya ataques',
      RB: 'Lateral Derecho - Defiende el lado derecho, apoya ataques',
      CB: 'Defensa Central - Principal defensor en el centro',
      GK: 'Portero - Previene goles, última línea de defensa'
    },
    
    // Positions
    positions: {
      ST: 'Delantero',
      LW: 'Extremo Izquierdo',
      RW: 'Extremo Derecho',
      CAM: 'Mediapunta',
      CM: 'Centrocampista',
      CDM: 'Pivote',
      LB: 'Lateral Izquierdo',
      RB: 'Lateral Derecho',
      CB: 'Defensa Central',
      GK: 'Portero'
    }
  }
};

export const getTranslation = (lang: Language, key: string): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};
