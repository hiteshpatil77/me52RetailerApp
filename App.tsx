/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import 'react-native-gesture-handler';
import {Image, ImageBackground, SafeAreaView, StatusBar, StyleSheet, useColorScheme, View} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {ThemeProvider} from './src/theme/ThemeProvider';
import { AppNavigator } from './src/navigation/AppNavigator';
import AuthProvider from './src/context/AuthContext';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CountryProvider from './src/context/Country';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { setCountry } from './src/utility/helpers';
import SplashScreen from "react-native-splash-screen"
import RippleSplash from './src/components/SplashScreen';
import Toast from "react-native-toast-message"

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  useCallback(setCountry, [])
  const [appReady, setAppReady] = useState(false)
  
  useEffect(() => {
    console.log("Setting app ready true")
    let timer = setTimeout(() => {
      setAppReady(true)
    }, 2000)
    
    return () => {
      clearTimeout(timer)
    }
  }, [])
  
  if(!appReady){
    return (
      <RippleSplash/>
      // <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      //   <View style={{backgroundColor: "#6C717A", width: 200, height: 200, borderRadius: 100, justifyContent: 'center', alignContent: 'center'}}>
      //     <Image source={require("./src/assets/ME_SECURE_LOGO.png")} style={{width: 100, height: 100}} resizeMode='contain' />
      //   </View>
      // </View>
    )
  }
  
  
  
  
    return (
      <SafeAreaProvider style={[styles.background]}>
          <ImageBackground source={require('./src/assets/app_bg.jpg')} style={[styles.background]} resizeMode='cover'>
            <GestureHandlerRootView style={{ flex: 1 }}>
              <ThemeProvider>
                <AuthProvider>
                  <CountryProvider>
                    <BottomSheetModalProvider>
                        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
                        <AppNavigator /> 
                        <Toast/>
                    </BottomSheetModalProvider>
                  </CountryProvider>
                </AuthProvider>
              </ThemeProvider>
            </GestureHandlerRootView>
          </ImageBackground>
      </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    // justifyContent: "center",
    // alignItems: 'center',
  }
})


export default App;
