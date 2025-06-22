/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import {StatusBar, useColorScheme} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {ThemeProvider} from './src/theme/ThemeProvider';
import { AppNavigator } from './src/navigation/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';


    return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppNavigator />  {/* ✅ Always render NavigationContainer here */}
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}



export default App;
