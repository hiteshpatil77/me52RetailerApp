/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import 'react-native-gesture-handler';
import {ImageBackground, SafeAreaView, StatusBar, StyleSheet, useColorScheme} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {ThemeProvider} from './src/theme/ThemeProvider';
import { AppNavigator } from './src/navigation/AppNavigator';
import AuthProvider from './src/context/AuthContext';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

function App() {
  const isDarkMode = useColorScheme() === 'dark';


    return (
      <SafeAreaView style={[styles.background]}>
        <ImageBackground source={require('./src/assets/app_bg.jpg')} style={[styles.background]} resizeMode='cover'>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider>
              <AuthProvider>
                <BottomSheetModalProvider>
                  <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
                  <AppNavigator /> 
                </BottomSheetModalProvider>
              </AuthProvider>
            </ThemeProvider>
          </GestureHandlerRootView>
        </ImageBackground>
      </SafeAreaView>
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
