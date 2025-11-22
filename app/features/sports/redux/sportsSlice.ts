import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { sportsApi } from '../../../api/sportsApi';
import { Match } from '../../../types/match';
import { Player } from '../../../types/player';
import { Team } from '../../../types/team';
import { Standing } from '../../../types/standing';

interface SportsState {
  matches: Match[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
  selectedMatchId?: string;
  players: Record<string, Player[]>;
  teams: Team[];
  teamsStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  standings: Standing[];
  standingsStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: SportsState = {
  matches: [],
  status: 'idle',
  players: {},
  teams: [],
  teamsStatus: 'idle',
  standings: [],
  standingsStatus: 'idle',
};

export const fetchMatches = createAsyncThunk('sports/fetchMatches', async (leagueId?: string) => {
  return sportsApi.fetchLeagueEvents(leagueId);
});

export const fetchPlayers = createAsyncThunk('sports/fetchPlayers', async (teamId: string) => {
  const players = await sportsApi.fetchTeamPlayers(teamId);
  return { teamId, players };
});

export const fetchTeams = createAsyncThunk('sports/fetchTeams', async (leagueId?: string) => {
  return sportsApi.fetchLeagueTeams(leagueId);
});

export const fetchStandings = createAsyncThunk('sports/fetchStandings', async (leagueId?: string) => {
  return sportsApi.fetchLeagueStandings(leagueId);
});

export const searchTeams = createAsyncThunk('sports/searchTeams', async (query: string) => {
  return sportsApi.searchTeams(query);
});

const sportsSlice = createSlice({
  name: 'sports',
  initialState,
  reducers: {
    selectMatch(state, action: PayloadAction<string | undefined>) {
      state.selectedMatchId = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchMatches.pending, state => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.matches = action.payload;
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchPlayers.fulfilled, (state, action) => {
        state.players[action.payload.teamId] = action.payload.players;
      })
      .addCase(fetchTeams.pending, state => {
        state.teamsStatus = 'loading';
      })
      .addCase(fetchTeams.fulfilled, (state, action) => {
        state.teamsStatus = 'succeeded';
        state.teams = action.payload;
      })
      .addCase(fetchTeams.rejected, state => {
        state.teamsStatus = 'failed';
      })
      .addCase(fetchStandings.pending, state => {
        state.standingsStatus = 'loading';
      })
      .addCase(fetchStandings.fulfilled, (state, action) => {
        state.standingsStatus = 'succeeded';
        state.standings = action.payload;
      })
      .addCase(fetchStandings.rejected, state => {
        state.standingsStatus = 'failed';
      })
      .addCase(searchTeams.fulfilled, (state, action) => {
        state.teams = action.payload;
        state.teamsStatus = 'succeeded';
      });
  },
});

export const { selectMatch } = sportsSlice.actions;
export default sportsSlice.reducer;




