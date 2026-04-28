import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigationNi from './src/navigations';

import createStore from './src/app/sagas';

import { Provider } from 'react-redux';

const { store } = createStore();

const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppNavigationNi />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;