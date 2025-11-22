import axios from 'axios';
import { Match } from '../types/match';
import { Team } from '../types/team';
import { Player } from '../types/player';
import { Standing } from '../types/standing';

// Using free sports APIs commonly available on free-apis.github.io
// Fallback to TheSportsDB as it's a reliable free API
const freeSportsClient = axios.create({
  baseURL: 'https://www.thesportsdb.com/api/v1/json/3',
  timeout: 15000,
});

// Alternative: Using a free football API (API-Football free tier alternative)
// For demo purposes, we'll use TheSportsDB which is free and doesn't require API key
const parseScore = (value: any) => {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const numeric = Number(value);
  return Number.isNaN(numeric) ? null : numeric;
};

const mapEventToMatch = (event: any): Match => ({
  id: event.idEvent,
  title: event.strEvent ?? `${event.strHomeTeam} vs ${event.strAwayTeam}`,
  league: event.strLeague ?? 'Unknown League',
  venue: event.strVenue ?? 'TBD',
  date: event.dateEvent ?? event.strTimestamp ?? new Date().toISOString(),
  time: event.strTime ?? 'TBD',
  status: event.strStatus ?? event.strProgress ?? 'Scheduled',
  description: event.strDescriptionEN ?? event.strShortDesc ?? undefined,
  thumbnail: event.strThumb ?? event.strPoster ?? event.strBanner ?? undefined,
  homeTeam: event.strHomeTeam ?? 'Home',
  awayTeam: event.strAwayTeam ?? 'Away',
  homeTeamId: event.idHomeTeam,
  awayTeamId: event.idAwayTeam,
  homeScore: parseScore(event.intHomeScore),
  awayScore: parseScore(event.intAwayScore),
});

const mapPlayer = (player: any): Player => ({
  id: player.idPlayer,
  name: player.strPlayer,
  position: player.strPosition,
  nationality: player.strNationality,
  thumbnail: player.strCutout ?? player.strThumb ?? undefined,
});

const mapTeam = (team: any): Team => ({
  id: team.idTeam,
  name: team.strTeam,
  league: team.strLeague ?? 'Unknown',
  badge: team.strTeamBadge ?? team.strTeamLogo ?? undefined,
  stadium: team.strStadium ?? undefined,
  description: team.strDescriptionEN ?? undefined,
  country: team.strCountry ?? undefined,
  formedYear: team.intFormedYear ?? undefined,
});

const mapStanding = (standing: any, index: number): Standing => ({
  teamId: standing.idTeam ?? '',
  teamName: standing.strTeam ?? '',
  position: standing.intRank ?? index + 1,
  played: standing.intPlayed ?? 0,
  wins: standing.intWin ?? 0,
  draws: standing.intDraw ?? 0,
  losses: standing.intLoss ?? 0,
  goalsFor: standing.intGoalsFor ?? 0,
  goalsAgainst: standing.intGoalsAgainst ?? 0,
  goalDifference: standing.intGoalDifference ?? 0,
  points: standing.intPoints ?? 0,
  badge: standing.strTeamBadge ?? undefined,
});

export const freeSportsApi = {
  async fetchLeagueEvents(leagueId = '4328'): Promise<Match[]> {
    try {
      const { data } = await freeSportsClient.get(`/eventspastleague.php?id=${leagueId}`);
      if (!data?.events) {
        return [];
      }
      return data.events.map(mapEventToMatch);
    } catch (error) {
      console.error('Error fetching matches:', error);
      return [];
    }
  },

  async fetchTeamPlayers(teamId: string): Promise<Player[]> {
    if (!teamId) {
      return [];
    }
    try {
      const { data } = await freeSportsClient.get(`/lookup_all_players.php?id=${teamId}`);
      if (!data?.player) {
        return [];
      }
      return data.player.slice(0, 5).map(mapPlayer);
    } catch (error) {
      console.error('Error fetching players:', error);
      return [];
    }
  },

  async fetchLeagueTeams(leagueId = '4328'): Promise<Team[]> {
    try {
      const { data } = await freeSportsClient.get(`/lookup_all_teams.php?id=${leagueId}`);
      if (!data?.teams) {
        return [];
      }
      return data.teams.map(mapTeam);
    } catch (error) {
      console.error('Error fetching teams:', error);
      return [];
    }
  },

  async fetchLeagueStandings(leagueId = '4328'): Promise<Standing[]> {
    try {
      const { data } = await freeSportsClient.get(`/lookuptable.php?l=${leagueId}&s=2023-2024`);
      if (!data?.table || !Array.isArray(data.table)) {
        return [];
      }
      return data.table.map((item: any, index: number) => mapStanding(item, index));
    } catch (error) {
      console.error('Error fetching standings:', error);
      return [];
    }
  },

  async searchTeams(query: string): Promise<Team[]> {
    if (!query.trim()) {
      return [];
    }
    try {
      const { data } = await freeSportsClient.get(`/searchteams.php?t=${encodeURIComponent(query)}`);
      if (!data?.teams) {
        return [];
      }
      return data.teams.map(mapTeam);
    } catch (error) {
      console.error('Error searching teams:', error);
      return [];
    }
  },
};

