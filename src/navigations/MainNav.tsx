import React from 'react';
import { View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { ROUTES } from '../utils';

import Home from '../screens/HomeScreen';
import Orders from '../screens/OrdersScreen';
import Profile from '../screens/ProfileScreen';
import Shop from '../screens/ShopScreen';
import FloatingBottomTab from '../components/FloatingBottomTab';

const Stack = createStackNavigator();

const MainNavigation = () => {
  return (
    <Stack.Navigator 
      initialRouteName={ROUTES.HOME}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={ROUTES.HOME} component={Home} />
      <Stack.Screen name={ROUTES.SHOP} component={Shop} />
      <Stack.Screen name={ROUTES.ORDERS} component={Orders} />
      <Stack.Screen name={ROUTES.PROFILE} component={Profile} />
    </Stack.Navigator>
  );
};

export default MainNavigation;