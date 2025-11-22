import favoritesReducer, { toggleFavorite } from '../app/features/favorites/redux/favoritesSlice';
import { Match } from '../app/types/match';

const match: Match = {
  id: '123',
  title: 'Team A vs Team B',
  league: 'Premier League',
  venue: 'Stadium',
  date: '2024-01-01',
  time: '21:00',
  status: 'Finished',
  homeTeam: 'Team A',
  awayTeam: 'Team B',
};

describe('favorites reducer', () => {
  it('toggles favorites', () => {
    const added = favoritesReducer(undefined, {
      type: toggleFavorite.fulfilled.type,
      payload: { [match.id]: match },
    });
    expect(Object.keys(added.items)).toContain(match.id);

    const removed = favoritesReducer(added, {
      type: toggleFavorite.fulfilled.type,
      payload: {},
    });
    expect(removed.items[match.id]).toBeUndefined();
  });
});




