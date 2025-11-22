import AsyncStorage from '@react-native-async-storage/async-storage';

export const storageKeys = {
  authUser: '@sportify/auth-user',
  authToken: '@sportify/auth-token',
  favorites: '@sportify/favorites',
};

export const saveObject = async <T>(key: string, value: T) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const getObject = async <T>(key: string) => {
  const stored = await AsyncStorage.getItem(key);
  if (!stored) {
    return null;
  }
  try {
    return JSON.parse(stored) as T;
  } catch {
    return null;
  }
};

export const removeKey = async (key: string) => {
  await AsyncStorage.removeItem(key);
};

