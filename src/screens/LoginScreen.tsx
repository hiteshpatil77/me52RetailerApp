import React, {useState} from 'react';
import {View, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity} from 'react-native';
import {Card} from '../components/Card';
import {Input} from '../components/Input';
import {Button} from '../components/Button';
import {Text} from '../components/Text';
import {useTheme} from '../theme/ThemeProvider';
import {ForgotPasswordScreen} from './ForgotPasswordScreen';
import loginService from '../services/login';
import { jwtDecode } from 'jwt-decode';
import { setStore } from '../services/asyncStorage';
import { useAuth } from '../context/AuthContext';
import PhoneNumber from '../components/PhoneNumber';
import { CountryCode, getCountryCallingCode } from 'libphonenumber-js';

interface LoginScreenProps {
  onLoginSuccess?: (value: boolean) => void;
}

export const LoginScreen = ({onLoginSuccess}: LoginScreenProps) => {
  const {theme, toggleTheme, colors} = useTheme();
  const { settingUsers } = useAuth()
  const [phoneNumber, setPhoneNumber] = useState(__DEV__ ? {countryCode: 'IN', phoneNumber: '9999999999'} : {
    countryCode: 'IN',
    phoneNumber: ''
  });
  const [password, setPassword] = useState(__DEV__ ? 'Admin@me52' : '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      const phonenumber = `${getCountryCallingCode(phoneNumber.countryCode as CountryCode)}${phoneNumber.phoneNumber}`
      const response = await loginService({phonenumber, password})
      const token = response.token
      const type = response.type
      const decodedToken = jwtDecode(token)
      const id = response.id
      const name = (decodedToken as any).name
      const userDetails = {token: token, type: type, name: name, id: id}
      console.log("Userdetails here ", userDetails)
      settingUsers(userDetails)
      await setStore("userdetails", userDetails)
      onLoginSuccess?.(true)
      setLoading(false)
    } catch (error) {
      console.log("On Login api throws error ", error)
      onLoginSuccess?.(false)
      setLoading(false)
    }
    // setTimeout(() => {
    //   setLoading(false);
    //   if (!email || !password) {
    //     setError('Please enter email and password');
    //   } else {
    //     setError('');
    //     if (onLoginSuccess) onLoginSuccess();
    //   }
    // }, 1000);
  };

  if (showForgot) {
    return <ForgotPasswordScreen onBack={() => setShowForgot(false)} />;
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.themeSwitchRow}>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeSwitchBtn}>
          <Text variant="caption" style={{color: colors.primary}}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
          </Text>
        </TouchableOpacity>
      </View>
      <Card style={styles.card}>
        <Text variant="heading" style={styles.title}>Sign In</Text>
        <PhoneNumber
          label="Phone Number"
          value={phoneNumber}
          onChangeText={(e, key) => setPhoneNumber((prev) => ({...prev, [key as keyof typeof phoneNumber]: e}))}
          placeholder="Enter your email"
          error={error && !phoneNumber ? error : ''}
          style={styles.input}
        />
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          error={error && !password ? error : ''}
          style={styles.input}
        />
        <TouchableOpacity style={styles.forgotBtn} onPress={() => setShowForgot(true)}>
          <Text variant="caption" style={{color: colors.primary}}>Forgot Password?</Text>
        </TouchableOpacity>
        <Button
          title={loading ? 'Signing In...' : 'Sign In'}
          onPress={onLogin}
          fullWidth
          loading={loading}
        />
      </Card>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  card: {
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
    marginHorizontal: 8,
  },
  title: {
    textAlign: 'center',
    marginBottom: 18,
  },
  input: {
    marginBottom: 10,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  themeSwitchRow: {
    alignItems: 'flex-end',
    marginBottom: 18,
    marginRight: 8,
  },
  themeSwitchBtn: {
    padding: 4,
  },
});
