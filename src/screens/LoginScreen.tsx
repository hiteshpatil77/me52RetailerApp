import React, {useState} from 'react';
import {View, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, Image} from 'react-native';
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
import { scaleSM } from '../utility/helpers';
import { SCREEN_WIDTH } from '../constant';
import Footer from '../components/Footer';
import Toast from 'react-native-toast-message';
import { onSuccess } from '../utility/Toaster';
import ShowPassword from "../assets/eye-password-show-svgrepo-com 1.svg"
import HidePassword from "../assets/Hide.svg"
interface LoginScreenProps {
  onLoginSuccess?: (value: boolean) => void;
}

export const LoginScreen = ({onLoginSuccess}: LoginScreenProps) => {
  const {theme, toggleTheme, colors} = useTheme();
  const { settingUsers } = useAuth()
  const [phonenumber, setPhonenumber] = useState(__DEV__ ? {countryCode: 'IN', phoneNumber: '9999999999'} : {
    countryCode: 'IN',
    phoneNumber: ''
  });
  const [password, setPassword] = useState(__DEV__ ? 'Admin@me52' : '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [showPassword, setShowpassword] = useState(false)

  const onLogin = async () => {
    try {
      setLoading(true);
      const phonenum = phonenumber.phoneNumber
      const countryCode = getCountryCallingCode(phonenumber.countryCode as CountryCode)
      const response = await loginService({phonenumber:phonenum, countryCode, password})
      const token = response.token
      const type = response.type
      const decodedToken = jwtDecode(token)
      const id = response.id
      const name = (decodedToken as any).name
      const userDetails = {token: token, type: type, name: name, id: id}
      console.log("Userdetails here ", userDetails)
      settingUsers(userDetails)
      await setStore("userdetails", userDetails)
      onSuccess("Login", "Login Successfull")
      onLoginSuccess?.(true)
      setLoading(false)
    } catch (error: any) {
      console.log("On Login api throws error ", error)
      // Toast.show({
      //   type: 'error',
      //   text1: "Login error",
      //   text2: error.response && error.response.message ? error.response.message : error.message
      // })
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
  
  const handlePhoneNumberChange = (event: string, key: string) => {
    setPhonenumber((prev) => ({...prev, [key as keyof typeof phonenumber]: event}))
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.themeSwitchRow}>
        <Image source={require("../assets/me_secure_dark.png")} resizeMode='contain' style={{width: 100, height: 100}} />
        <Text style={{color: colors.text, fontSize: scaleSM(32), fontWeight: 500, width: SCREEN_WIDTH, textAlign: 'center'}} numberOfLines={1}>Welcome Back</Text>
        {/* <TouchableOpacity onPress={toggleTheme} style={styles.themeSwitchBtn}>
          <Text variant="caption" style={{color: colors.primary}}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
          </Text>
        </TouchableOpacity> */}
      </View>
      <View>
        
        {/* <Card style={styles.card}> */}
          {/* <Text variant="heading" style={styles.title}>Sign In</Text> */}
          <PhoneNumber
            value={phonenumber}
            onChangeText={(e, key) => handlePhoneNumberChange(e, key as string)}
            placeholder="Enter your phone number"
            error={error && !phonenumber ? error : ''}
            style={styles.input}
            name={{
              phoneNumber: "phoneNumber",
              countryCode: "countryCode"
            }}
          />
          <View>
            <Input
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              error={error && !password ? error : ''}
              style={styles.input}
            />
            <TouchableOpacity onPress={() => setShowpassword(!showPassword)} activeOpacity={0.8} style={{position: 'absolute', right: '5%', top: '15%'}}>
              {showPassword ? <ShowPassword/> : <HidePassword/>}
            </TouchableOpacity>
          </View>
          
            <View style={{flexDirection:"row"}}>
              
              <Text variant="caption">Forgot Password ?   
              </Text>
              <TouchableOpacity style={[styles.forgotBtn, {marginLeft: scaleSM(5)}]} onPress={() => setShowForgot(true)}>
                <Text variant='caption' style={{color: colors.orange, marginLeft: scaleSM(5), textDecorationLine: 'underline'}}>Reset Here</Text>  
              </TouchableOpacity>
            </View>
          <Button
            title={loading ? 'Signing In...' : 'Sign In'}
            onPress={onLogin}
            variant='darker'
            fullWidth
            style={{marginTop: scaleSM(50)}}
            loading={loading}
          />
          <View style={{position: 'absolute', bottom: "-70%"}}>
            <Footer/>
          </View>
        {/* </Card> */}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    marginVertical: scaleSM(80),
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
    marginBottom: 20,
  },
  forgotBtn: {
    // marginBottom: 8,
  },
  themeSwitchRow: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    width: "100%"
    // marginRight: 8,
    // width: 200,
    // height: 200
  },
  themeSwitchBtn: {
    padding: 4,
  },
});
