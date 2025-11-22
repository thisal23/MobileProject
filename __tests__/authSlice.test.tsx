import authReducer, { loginUser, logoutUser } from '../app/features/auth/redux/authSlice';
import { User } from '../app/types/user';

const sampleUser: User = {
  id: 1,
  name: 'Emily Stone',
  username: 'emilys',
  email: 'emily@example.com',
};

describe('auth reducer', () => {
  it('handles login success', () => {
    const state = authReducer(undefined, {
      type: loginUser.fulfilled.type,
      payload: { user: sampleUser, token: 'token-123' },
    });

    expect(state.user?.username).toBe('emilys');
    expect(state.token).toBe('token-123');
    expect(state.status).toBe('succeeded');
  });

  it('handles logout', () => {
    const loggedIn = {
      user: sampleUser,
      token: 'token-123',
      status: 'succeeded' as const,
    };
    const state = authReducer(loggedIn, { type: logoutUser.fulfilled.type });
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
  });
});




