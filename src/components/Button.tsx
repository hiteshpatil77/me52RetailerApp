import React from 'react';
import {TouchableOpacity, Text, StyleSheet, ViewStyle, ActivityIndicator} from 'react-native';
import {useTheme} from '../theme/ThemeProvider';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'neutral';
  fullWidth?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  disabled?: boolean;
};

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  fullWidth = false,
  loading = false,
  style,
  disabled = false,
}: ButtonProps) => {
  const {colors, theme} = useTheme();
  const getBg = () => {
    if (variant === 'outline') return 'transparent';
    if (theme === 'dark') return colors.primary;
    return colors.primary;
  };
  const getTextColor = () => {
    if (variant === 'outline') return colors.primary;
    if (theme === 'dark') return '#212121';
    return '#212121';
  };
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: getBg(),
          borderColor: colors.border,
          borderWidth: variant === 'outline' ? 2 : 0,
          width: fullWidth ? '100%' : undefined,
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, {color: getTextColor()}]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
