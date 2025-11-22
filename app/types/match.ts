export interface Match {
  id: string;
  title: string;
  league: string;
  venue: string;
  date: string;
  time: string;
  status: string;
  thumbnail?: string;
  description?: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamId?: string;
  awayTeamId?: string;
  homeScore?: number | null;
  awayScore?: number | null;
}

