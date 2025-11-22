import axios from 'axios';
import { User } from '../../../types/user';

// Using dummyjson.com for authentication as specified
// Documentation: https://dummyjson.com/docs
const authClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

const transformUser = (data: any): User => ({
  id: data.id ?? Date.now(),
  name: [data.firstName, data.lastName].filter(Boolean).join(' ') || data.username,
  username: data.username ?? data.email ?? 'sportify-user',
  email: data.email ?? `${data.username ?? 'sportify'}@example.com`,
  avatar: data.image,
});

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await authClient.post('/auth/login', payload);

    return {
      token: data.token ?? data.accessToken ?? `token-${data.id}`,
      user: transformUser(data),
    };
  },
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await authClient.post('/users/add', {
      firstName: payload.firstName,
      lastName: payload.lastName,
      username: payload.username,
      email: payload.email,
      password: payload.password,
    });

    return {
      token: `token-${data.id ?? Date.now()}`,
      user: transformUser({ ...data, username: payload.username, email: payload.email }),
    };
  },
};




