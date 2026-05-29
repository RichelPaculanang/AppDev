import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import FloatingBottomTab from './FloatingBottomTab';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {children}
      </View>
      <FloatingBottomTab />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
});

export default MainLayout;
