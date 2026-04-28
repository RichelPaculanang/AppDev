import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';

import { resetLogin } from '../app/reducers/auth';
import CustomCard from '../components/CustomCard';
import { IMG } from '../utils';

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(resetLogin());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>HomeScreen</Text>

      <Image
        source={IMG.LOGO}
        style={styles.logo}
        resizeMode="contain"
      />

      <CustomCard label="Welcome to Chelswear" />

      <TouchableOpacity onPress={handleLogout} activeOpacity={0.8}>
        <View style={styles.logoutButton}>
          <Text style={styles.logoutText}>LOGOUT</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  logoutButton: {
    padding: 20,
    backgroundColor: 'purple',
    borderRadius: 10,
  },
  logoutText: {
    fontSize: 28,
    color: 'white',
  },
});

export default HomeScreen;