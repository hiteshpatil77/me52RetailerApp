import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface UsageBarProps {
    params1: number,
    params2: number
}

const UsageBar = ({ params1, params2 }: UsageBarProps) => {
    
    const total = params1 + params2
    const param1Percentage = Math.floor((params1/total) * 100)
    
  const remainingPercent = 100 - param1Percentage;

  return (
    <View style={[styles.container]}>
      <View style={[styles.used, { flex: param1Percentage }]} />
      <View style={[styles.remaining, { flex: remainingPercent }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    overflow: 'hidden',
    height: 5,
    backgroundColor: '#e0e0e0',
  },
  used: {
    backgroundColor: '#FF9100', // red/orange (used)
  },
  remaining: {
    backgroundColor: '#FFC476', // green (remaining)
  },
});

export default UsageBar;
