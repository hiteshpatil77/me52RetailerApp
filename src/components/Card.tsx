import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {useTheme} from '../theme/ThemeProvider';

type CardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export const Card = ({children, style}: CardProps) => {
  const {colors} = useTheme();
  return (
    <View style={[styles.card, {backgroundColor: colors.card, shadowColor: colors.primary}, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 24,
    margin: 12,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
});
