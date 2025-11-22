import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Match } from '../../../types/match';
import { getObject, saveObject, storageKeys } from '../../../utils/storage';

type FavoritesDictionary = Record<string, Match>;

interface FavoritesState {
  items: FavoritesDictionary;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: FavoritesState = {
  items: {},
  status: 'idle',
};

export const hydrateFavorites = createAsyncThunk('favorites/hydrate', async () => {
  const stored = await getObject<FavoritesDictionary>(storageKeys.favorites);
  return stored ?? {};
});

export const toggleFavorite = createAsyncThunk('favorites/toggle', async (match: Match, { getState }) => {
  const state = getState() as { favorites: FavoritesState };
  const exists = Boolean(state.favorites.items[match.id]);
  const nextItems: FavoritesDictionary = { ...state.favorites.items };
  if (exists) {
    delete nextItems[match.id];
  } else {
    nextItems[match.id] = match;
  }
  await saveObject(storageKeys.favorites, nextItems);
  return nextItems;
});

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(hydrateFavorites.pending, state => {
        state.status = 'loading';
      })
      .addCase(hydrateFavorites.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      });
  },
});

export const selectIsFavorite = (state: { favorites: FavoritesState }, matchId: string) =>
  Boolean(state.favorites.items[matchId]);

export const selectFavoritesList = (state: { favorites: FavoritesState }) =>
  Object.values(state.favorites.items);

export default favoritesSlice.reducer;




