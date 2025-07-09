import React from 'react';
import {TextInput, View, Text, StyleSheet, ViewStyle, KeyboardTypeOptions} from 'react-native';
import {useTheme} from '../theme/ThemeProvider';


type InputProps = {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  style?: ViewStyle;
  keyboardType?: string
  readonly?: boolean
};

export const Input = ({label, value, onChangeText, placeholder, error, secureTextEntry, style, keyboardType, readonly}: InputProps) => {
  const {colors, theme} = useTheme();
  return (
    <View style={style}>
      {label && <Text style={[styles.label, {color: colors.text}]}>{label}</Text>}
      <TextInput
        value={value}
        readOnly={readonly}
        onChangeText={(e) => onChangeText(e)}
        placeholder={placeholder}
        placeholderTextColor={theme === 'dark' ? '#BDBDBD' : '#757575'}
        secureTextEntry={secureTextEntry}
        style={[
          styles.input,
          {
            backgroundColor: theme === 'dark' ? '#232323' : '#FFF',
            color: colors.text,
            borderColor: error ? colors.error : colors.border,
            shadowColor: theme === 'dark' ? colors.primary : undefined,
          },
        ]}
        keyboardType={keyboardType && keyboardType === 'number' ? 'numeric': 'default'}
      />
      {error && <Text style={[styles.error, {color: colors.error}]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontWeight: '600',
    fontSize: 15,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1.5,
    padding: 12,
    fontSize: 16,
    marginBottom: 2,
  },
  error: {
    marginTop: 2,
    fontSize: 13,
  }
});
