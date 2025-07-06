import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminDashboardScreen } from '../screens/AdminDashboardScreen';
import { LoginScreen } from '../screens/LoginScreen';
// import { FaqSupportCard } from '@components/FaqSupportCard';
import { AddCustomerScreen } from '../screens/AddCustomerScreen';
// Import your FAQ and Support screens here
// import { FAQScreen } from '../screens/FAQScreen';
// import { SupportScreen } from '../screens/SupportScreen';

export const SCREENS = {
  Login: 'Login',
  AdminDashboard: 'AdminDashboard',
  FAQ: 'FAQ',
  Support: 'Support',
  AddCustomer: 'AddCustomer'
};

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen name={SCREENS.Login}>
            {() => <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />}
          </Stack.Screen>
        ) : (
          <Stack.Group>
            <Stack.Screen name={SCREENS.AdminDashboard} component={AdminDashboardScreen} />
            <Stack.Group screenOptions={{headerShown: true}}>
              <Stack.Screen name={SCREENS.AddCustomer} component={AddCustomerScreen}  />
            </Stack.Group>
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

