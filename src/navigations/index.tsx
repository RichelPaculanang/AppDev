import { NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { Platform, StatusBar, View } from 'react-native';

import AuthNav from './AuthNav';
import MainNav from './MainNav';
import FloatingBottomTab from '../components/FloatingBottomTab';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/reducers';

export default () => {
  const { data } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor('transparent', true);
      StatusBar.setTranslucent(true);
    }
  }, []);

  console.log('TEST: ', JSON.stringify(data, null, 2));

  let isLoggedIn = !!data;

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainNav /> : <AuthNav />}
    </NavigationContainer>
  );
};