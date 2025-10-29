import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const Gradient = ({ children }) => {
  return (
    <LinearGradient
      colors={['#fff', '#fff', '#fff', '#004A6D']}
      style={styles.gradient}
      start={{ x: 1, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});

export default Gradient;
