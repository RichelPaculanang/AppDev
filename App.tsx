/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import createStore from './src/app/sagas';
import RootNav from './src/navigations';

const { store } = createStore();

function Loading() {
  return <View style={{ flex: 1, backgroundColor: '#ffffff' }} />;
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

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
