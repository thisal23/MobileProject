import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './app/navigation';
import { store } from './app/redux/store';
import { ThemeProvider } from './app/theme/ThemeContext';
import { useAppDispatch } from './app/redux/hooks';
import { restoreSession } from './app/features/auth/redux/authSlice';
import { hydrateFavorites } from './app/features/favorites/redux/favoritesSlice';

const Bootstrap = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(restoreSession());
    dispatch(hydrateFavorites());
  }, [dispatch]);
  return <RootNavigator />;
};

const App = () => (
  <Provider store={store}>
    <ThemeProvider>
      <SafeAreaProvider>
        <Bootstrap />
      </SafeAreaProvider>
    </ThemeProvider>
  </Provider>
);

export default App;
