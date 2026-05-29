import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { IMG } from '../utils';

import MainLayout from '../components/MainLayout';

const ProfileScreen = () => {
  return (
    <MainLayout>
      <View style={styles.container}>
        <View style={styles.profileCard}>
          <Image source={IMG.LOGO} style={styles.logo} />
          <Text style={styles.title}>Profile Settings</Text>
          <Text style={styles.subtitle}>Manage your account details and preferences.</Text>
        </View>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Profile Information</Text>
          <Text style={styles.infoText}>This is a placeholder for user profile details. In a full implementation, you would see your name, email, and other personal settings here.</Text>
        </View>
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60, // Space for hidden header
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#4b5563',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  infoTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  infoText: {
    color: '#374151',
    fontSize: 15,
    lineHeight: 22,
  },
});

export default ProfileScreen;
