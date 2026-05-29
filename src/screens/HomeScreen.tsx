import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { resetLogin } from '../app/reducers/auth';
import { ROUTES } from '../utils';
import type { RootState } from '../app/reducers';

import MainLayout from '../components/MainLayout';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { data } = useSelector((state: RootState) => state.auth);

  const user = data?.user || data;
  const username = user?.username || user?.name || 'User';
  const role = user?.role || user?.type || 'Member';

  const handleLogout = () => {
    dispatch(resetLogin());
  };

  return (
    <MainLayout>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <Text style={styles.eyebrow}>Homepage</Text>
          <Text style={styles.title}>Welcome back, {username}!</Text>
          <Text style={styles.subtitle}>
            You’re signed in as {role}. Use the navigation bar to browse the backend shop, review your orders, and manage your profile.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Actions</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={handleLogout}>
            <Text style={styles.primaryButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    gap: 16,
    paddingBottom: 130, // Increased padding for global floating bar
    paddingTop: 60,    // Added top padding since header is hidden
  },
  heroCard: {
    backgroundColor: '#9c27b0',
    borderRadius: 16,
    padding: 24,
  },
  eyebrow: {
    color: '#f4d8ff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#f9ebff',
    fontSize: 16,
    lineHeight: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
  },
  cardTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: '#9c27b0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#9c27b0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonText: {
    color: '#9c27b0',
    fontSize: 16,
    fontWeight: '700',
  },
  ghostButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ghostButtonText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default HomeScreen;