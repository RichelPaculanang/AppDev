/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import createStore from './src/app/sagas';
import RootNav from './src/navigations';
import './src/utils/firebase';
import { initializeNotifications } from './src/utils/notifications';
import { connectWebSocket } from './src/utils/websocket';

const { store } = createStore();

function Loading() {
  return <View style={{ flex: 1, backgroundColor: '#ffffff' }} />;
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Initialize notifications system
    initializeNotifications();
    
    // Connect to WebSocket server for push notifications
    connectWebSocket();
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <RootNav />
        </SafeAreaProvider>
    </Provider>
  );
}

export default App;
