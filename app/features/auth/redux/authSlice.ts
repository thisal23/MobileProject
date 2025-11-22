import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi, LoginPayload, RegisterPayload } from '../api/authApi';
import { User } from '../../../types/user';
import { getObject, removeKey, saveObject, storageKeys } from '../../../utils/storage';

export interface AuthState {
  user: User | null;
  token: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'idle',
};

export const restoreSession = createAsyncThunk('auth/restoreSession', async () => {
  const user = await getObject<User>(storageKeys.authUser);
  const token = await getObject<string>(storageKeys.authToken);
  if (user && token) {
    return { user, token };
  }
  return { user: null, token: null };
});

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await authApi.login(payload);
      await saveObject(storageKeys.authUser, response.user);
      await saveObject(storageKeys.authToken, response.token);
      return response;
    } catch (error: any) {
      const message = error?.response?.data?.message ?? 'Unable to login';
      return rejectWithValue(message);
    }
  },
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (payload: RegisterPayload, { rejectWithValue }) => {
    try {
      const response = await authApi.register(payload);
      await saveObject(storageKeys.authUser, response.user);
      await saveObject(storageKeys.authToken, response.token);
      return response;
    } catch (error: any) {
      const message = error?.response?.data?.message ?? 'Unable to register';
      return rejectWithValue(message);
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await removeKey(storageKeys.authUser);
  await removeKey(storageKeys.authToken);
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(restoreSession.pending, state => {
        state.status = 'loading';
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = 'idle';
      })
      .addCase(restoreSession.rejected, state => {
        state.status = 'idle';
        state.user = null;
        state.token = null;
      })
      .addCase(loginUser.pending, state => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) ?? action.error.message ?? 'Unable to login';
      })
      .addCase(registerUser.pending, state => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) ?? action.error.message ?? 'Unable to register';
      })
      .addCase(logoutUser.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.status = 'idle';
        state.error = undefined;
      });
  },
});

export default authSlice.reducer;


