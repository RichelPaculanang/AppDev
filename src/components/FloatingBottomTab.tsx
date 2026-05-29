import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import { ROUTES } from '../utils';

const { width } = Dimensions.get('window');

const navItems = [
  { label: 'Home', route: ROUTES.HOME },
  { label: 'Shop', route: ROUTES.SHOP },
  { label: 'Orders', route: ROUTES.ORDERS },
  { label: 'Profile', route: ROUTES.PROFILE },
];

const FloatingBottomTab = () => {
  const navigation = useNavigation<any>();
  
  // Get the current route name
  const activeRoute = useNavigationState((state) => {
    if (!state) return ROUTES.HOME;
    const route = state.routes[state.index];
    return route.name;
  });

  const handleNavigate = (route: string) => {
    if (activeRoute === route) return;
    navigation.navigate(route);
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {navItems.map((item) => {
          const isActive = activeRoute === item.route;
          return (
            <TouchableOpacity
              key={item.route}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
              onPress={() => handleNavigate(item.route)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    zIndex: 1000,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 35,
    height: 70,
    width: '100%',
    maxWidth: 500,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  tabButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  tabButtonActive: {
    backgroundColor: '#9c27b0',
  },
  tabText: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#ffffff',
  },
});

export default FloatingBottomTab;
