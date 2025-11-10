export interface PositionChip {
  code: string;
  label: string;
  labelHe: string;
  color: 'red' | 'yellow' | 'blue' | 'gray';
  minuteRange?: string;
}

export interface VideoItem {
  id: string;
  type: 'file' | 'youtube';
  url: string;
  label: string;
  thumbnail?: string;
  fileName?: string;
}

export interface Match {
  id: string;
  clubId: string;
  date: string;
  opponent: string;
  homeAway: 'home' | 'away';
  type: string;
  finalScore: string;
  result: 'win' | 'draw' | 'loss';
  minutes: number;
  onMinute?: number;
  offMinute?: number;
  positions: PositionChip[];
  goals: number;
  assists: number;
  recoveries: number;
  turnovers: number;
  rating: number;
  teamGoalsWhileOnPitch: number;
  playerInvolvements: number;
  involvement: number;
  netPossessionImpact: number;
  notes: string;
  videoUrl?: string;
  videos?: VideoItem[];
  hasVideo: boolean;
}

export interface AnalysisItem {
  id: string;
  category: string;
  topic: string;
  detail: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  hasClip: boolean;
  timestamp: string;
}

export interface Drill {
  id: string;
  linkedAnalysisId?: string;
  drill: string;
  objective: string;
  plan: string;
  resources: string;
  progressNote: string;
  status: 'planned' | 'active' | 'completed';
  videoUrl?: string;
  videoType?: 'file' | 'youtube';
  videoThumbnail?: string;
  externalLink?: string;
  externalLinkTitle?: string;
}

export interface Club {
  id: string;
  name: string;
  logo?: string;
  accentColor: string;
  periodFrom: string;
  periodTo: string;
  matches: Match[];
  drills: Drill[];
  analysisItems: AnalysisItem[];
}

export interface Season {
  id: string;
  name: string;
  clubs: Club[];
}

export const positionOptions: PositionChip[] = [
  { code: 'ST', label: 'Striker', labelHe: 'חלוץ', color: 'red' },
  { code: 'LW', label: 'Left Wing', labelHe: 'אגף שמאל', color: 'red' },
  { code: 'RW', label: 'Right Wing', labelHe: 'אגף ימין', color: 'red' },
  { code: 'CAM', label: 'Attacking Mid', labelHe: 'קשר התקפי', color: 'yellow' },
  { code: 'CM', label: 'Central Mid', labelHe: 'קשר מרכזי', color: 'yellow' },
  { code: 'CDM', label: 'Defensive Mid', labelHe: 'קשר הגנתי', color: 'yellow' },
  { code: 'LB', label: 'Left Back', labelHe: 'בלם שמאל', color: 'blue' },
  { code: 'RB', label: 'Right Back', labelHe: 'בלם ימין', color: 'blue' },
  { code: 'CB', label: 'Center Back', labelHe: 'מגן', color: 'blue' },
  { code: 'GK', label: 'Goalkeeper', labelHe: 'שוער', color: 'gray' }
];

export const mockMatches: Match[] = [
  {
    id: '1',
    clubId: 'maccabi-haifa-2024',
    date: '2024-11-05',
    opponent: 'Maccabi Tel Aviv',
    homeAway: 'home',
    type: 'League',
    finalScore: '2-1',
    result: 'win',
    minutes: 90,
    onMinute: 0,
    offMinute: 90,
    positions: [
      { code: 'ST', label: 'Striker', labelHe: 'חלוץ', color: 'red', minuteRange: '1-90' }
    ],
    goals: 1,
    assists: 1,
    recoveries: 8,
    turnovers: 3,
    rating: 8.5,
    teamGoalsWhileOnPitch: 2,
    playerInvolvements: 2,
    involvement: 100,
    netPossessionImpact: 12,
    notes: 'Excellent positioning and decision making',
    hasVideo: true
  },
  {
    id: '2',
    clubId: 'maccabi-haifa-2024',
    date: '2024-10-30',
    opponent: 'Hapoel Beer Sheva',
    homeAway: 'away',
    type: 'League',
    finalScore: '1-1',
    result: 'draw',
    minutes: 85,
    onMinute: 0,
    offMinute: 85,
    positions: [
      { code: 'LW', label: 'Left Wing', labelHe: 'אגף שמאל', color: 'red', minuteRange: '1-85' }
    ],
    goals: 0,
    assists: 1,
    recoveries: 6,
    turnovers: 5,
    rating: 7.0,
    teamGoalsWhileOnPitch: 1,
    playerInvolvements: 1,
    involvement: 100,
    netPossessionImpact: -2,
    notes: 'Good work rate, need better ball retention',
    hasVideo: true
  },
  {
    id: '3',
    clubId: 'maccabi-haifa-2024',
    date: '2024-10-22',
    opponent: 'Beitar Jerusalem',
    homeAway: 'home',
    type: 'Cup',
    finalScore: '3-0',
    result: 'win',
    minutes: 90,
    onMinute: 0,
    offMinute: 90,
    positions: [
      { code: 'ST', label: 'Striker', labelHe: 'חלוץ', color: 'red', minuteRange: '1-45' },
      { code: 'RW', label: 'Right Wing', labelHe: 'אגף ימין', color: 'red', minuteRange: '46-90' }
    ],
    goals: 2,
    assists: 0,
    recoveries: 7,
    turnovers: 2,
    rating: 9.0,
    teamGoalsWhileOnPitch: 3,
    playerInvolvements: 2,
    involvement: 66.67,
    netPossessionImpact: 15,
    notes: 'Outstanding performance, clinical finishing',
    hasVideo: true
  },
  {
    id: '4',
    clubId: 'maccabi-haifa-2024',
    date: '2024-10-15',
    opponent: 'Maccabi Haifa',
    homeAway: 'away',
    type: 'League',
    finalScore: '0-2',
    result: 'loss',
    minutes: 75,
    onMinute: 0,
    offMinute: 75,
    positions: [
      { code: 'LW', label: 'Left Wing', labelHe: 'אגף שמאל', color: 'red', minuteRange: '1-75' }
    ],
    goals: 0,
    assists: 0,
    recoveries: 4,
    turnovers: 7,
    rating: 6.0,
    teamGoalsWhileOnPitch: 0,
    playerInvolvements: 0,
    involvement: 0,
    netPossessionImpact: -8,
    notes: 'Difficult match, struggled with pressing',
    hasVideo: false
  },
  {
    id: '5',
    clubId: 'maccabi-haifa-2024',
    date: '2024-10-08',
    opponent: 'Hapoel Haifa',
    homeAway: 'home',
    type: 'League',
    finalScore: '2-2',
    result: 'draw',
    minutes: 90,
    onMinute: 0,
    offMinute: 90,
    positions: [
      { code: 'ST', label: 'Striker', labelHe: 'חלוץ', color: 'red' }
    ],
    goals: 1,
    assists: 0,
    recoveries: 9,
    turnovers: 4,
    rating: 7.5,
    teamGoalsWhileOnPitch: 2,
    playerInvolvements: 1,
    involvement: 50,
    netPossessionImpact: 5,
    notes: 'Good recovery work, solid performance',
    hasVideo: true
  }
];

export const mockAnalysisItems: AnalysisItem[] = [
  {
    id: '1',
    category: 'Attacking',
    topic: 'Positioning in Box',
    detail: 'Excellent movement to find space between defenders',
    priority: 'high',
    status: 'completed',
    hasClip: true,
    timestamp: '23:45'
  },
  {
    id: '2',
    category: 'Defending',
    topic: 'High Press Timing',
    detail: 'Need to work on trigger moments for pressing',
    priority: 'high',
    status: 'in-progress',
    hasClip: true,
    timestamp: '67:12'
  },
  {
    id: '3',
    category: 'Technical',
    topic: 'First Touch Under Pressure',
    detail: 'Improved ball control in tight spaces',
    priority: 'medium',
    status: 'in-progress',
    hasClip: false,
    timestamp: '-'
  },
  {
    id: '4',
    category: 'Tactical',
    topic: 'Transition Defense',
    detail: 'Quick recovery runs when losing possession',
    priority: 'medium',
    status: 'pending',
    hasClip: true,
    timestamp: '34:28'
  }
];

export const mockDrills: Drill[] = [
  {
    id: '1',
    linkedAnalysisId: '1',
    drill: 'Box Movement Patterns',
    objective: 'Improve positioning for goal scoring opportunities',
    plan: '3x per week, 20 min sessions',
    resources: 'Video analysis clips, cone setup',
    progressNote: 'Showing improvement in match situations',
    status: 'active',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    videoType: 'youtube',
    externalLink: 'https://example.com/box-movement-guide',
    externalLinkTitle: 'Box Movement Training Guide'
  },
  {
    id: '2',
    linkedAnalysisId: '2',
    drill: 'Press Trigger Recognition',
    objective: 'Enhance decision-making in high press situations',
    plan: '2x per week with video review',
    resources: 'Match footage, tactical board',
    progressNote: 'Working on body shape and timing',
    status: 'active',
    videoUrl: 'https://www.youtube.com/watch?v=example',
    videoType: 'youtube'
  },
  {
    id: '3',
    linkedAnalysisId: '3',
    drill: 'Rondo Under Pressure',
    objective: 'Improve first touch and quick passing',
    plan: 'Daily warm-up drill',
    resources: 'Small grid, multiple balls',
    progressNote: 'Consistently performing well',
    status: 'completed',
    externalLink: 'https://example.com/rondo-exercises',
    externalLinkTitle: 'Rondo Training Article'
  }
];

export const calculateInvolvementPercentage = (
  playerInvolvements: number,
  teamGoalsWhileOnPitch: number
): number => {
  if (teamGoalsWhileOnPitch === 0) return 0;
  return (playerInvolvements / teamGoalsWhileOnPitch) * 100;
};

export const calculateSeasonStats = (matches: Match[]) => {
  const totalMinutes = matches.reduce((sum, m) => sum + m.minutes, 0);
  const totalGoals = matches.reduce((sum, m) => sum + m.goals, 0);
  const totalAssists = matches.reduce((sum, m) => sum + m.assists, 0);
  const totalRecoveries = matches.reduce((sum, m) => sum + m.recoveries, 0);
  const totalTurnovers = matches.reduce((sum, m) => sum + m.turnovers, 0);
  const avgRating = matches.length > 0 
    ? matches.reduce((sum, m) => sum + m.rating, 0) / matches.length 
    : 0;
  
  const totalTeamGoals = matches.reduce((sum, m) => sum + m.teamGoalsWhileOnPitch, 0);
  const totalPlayerInvolvements = matches.reduce((sum, m) => sum + m.playerInvolvements, 0);
  const avgInvolvement = totalTeamGoals > 0 
    ? (totalPlayerInvolvements / totalTeamGoals) * 100 
    : 0;
  const avgNetPossessionImpact = matches.length > 0
    ? matches.reduce((sum, m) => sum + m.netPossessionImpact, 0) / matches.length
    : 0;
  
  const per90Minutes = totalMinutes / 90;
  
  return {
    minutesPlayed: totalMinutes,
    goals: totalGoals,
    assists: totalAssists,
    goalsAssistsPer90: per90Minutes > 0 ? ((totalGoals + totalAssists) / per90Minutes).toFixed(2) : '0.00',
    recoveries: totalRecoveries,
    turnoversPer90: per90Minutes > 0 ? (totalTurnovers / per90Minutes).toFixed(2) : '0.00',
    netPossessionImpact: avgNetPossessionImpact.toFixed(1),
    avgRating: avgRating.toFixed(1),
    involvement: avgInvolvement.toFixed(2)
  };
};

export const getInvolvementColor = (percentage: number): string => {
  if (percentage >= 70) return '#4CAF50'; // green
  if (percentage >= 40) return '#FDD835'; // yellow
  return '#F44336'; // red
};

// Create initial season structure with mock data
export const mockSeasons: Season[] = [
  {
    id: '2024-25',
    name: '2024/25',
    clubs: [
      {
        id: 'maccabi-haifa-2024',
        name: 'Maccabi Haifa',
        logo: '',
        accentColor: '#FDD835',
        periodFrom: '2024-07-01',
        periodTo: '2025-12-31',
        matches: mockMatches,
        drills: mockDrills,
        analysisItems: mockAnalysisItems
      },
      {
        id: 'hapoel-telaviv-2025',
        name: 'Hapoel Tel Aviv',
        logo: '',
        accentColor: '#E53935',
        periodFrom: '2025-01-01',
        periodTo: '2025-06-30',
        matches: [],
        drills: [],
        analysisItems: []
      }
    ]
  }
];
