export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  MatchDetails: { matchId: string };
};

import { NavigatorScreenParams } from '@react-navigation/native';

export type AppTabsParamList = {
  Dashboard: NavigatorScreenParams<HomeStackParamList>;
  Teams: undefined;
  Standings: undefined;
  Statistics: undefined;
  Favorites: undefined;
  Profile: undefined;
};


