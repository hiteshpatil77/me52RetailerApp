import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminDashboardScreen } from '../screens/AdminDashboardScreen';
import { LoginScreen } from '../screens/LoginScreen';
// import { FaqSupportCard } from '@components/FaqSupportCard';
import { AddCustomerScreen } from '../screens/AddCustomerScreen';
import BarCodeScanner from '../components/Barcode';
import { useAuth } from '../context/AuthContext';
import { getItem } from '../services/asyncStorage';
import ListCustomer from '../screens/ListCustomerScreen';
import ListOrder from '../screens/ListOrder';
import AddOrder from '../screens/AddOrder';
import Test from '../screens/Test';
import AddNotification from '../screens/AddNotifications';
// Import your FAQ and Support screens here
// import { FAQScreen } from '../screens/FAQScreen';
// import { SupportScreen } from '../screens/SupportScreen';

export const SCREENS = {
  Login: 'Login',
  AdminDashboard: 'AdminDashboard',
  FAQ: 'FAQ',
  Support: 'Support',
  AddCustomer: 'AddCustomer',
  Barcode: 'Barcode',
  ListCustomer: 'ListCustomer',
  AddOrder: 'AddOrder',
  ListOrder: 'ListOrder',
  AddNotification: 'AddNotification',
  ListNotification: 'ListNotification'
};

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  const { users, settingUsers } = useAuth()
  const [isLoggedIn, setIsLoggedIn] = useState(users == null || (!users.name && !users.token && !users.type));
  
  const getUserDetails = async(mounted: boolean ) => {
    try {
      const userDetails = await getItem("userdetails")
      if(mounted){
        if(userDetails){
          const name = userDetails.name
          const token = userDetails.token
          const type = userDetails.type
          const id = userDetails.id
          if(name && token && type && id){
            settingUsers({name, token, type, id})
            setIsLoggedIn(true)
          }else{
            setIsLoggedIn(false)
          }
        }else{
          setIsLoggedIn(false)
        }
      }
    } catch (error) {
      console.log("Error while getUserDetails ", error)
      if(mounted) setIsLoggedIn(false)
    }
  }
  
  const handleLoggedIn = (value: boolean) => {
    setIsLoggedIn(value)
  }
  
  useEffect(() => {
    let mounted = true
    getUserDetails(mounted)
    
    return () => {
      mounted = false
    }
  }, [])
  
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen name={SCREENS.Login}>
            {() => <LoginScreen onLoginSuccess={(e) => handleLoggedIn(e)} />}
          </Stack.Screen>
        ) : (
          <Stack.Group>
            <Stack.Screen name={SCREENS.AdminDashboard} component={AdminDashboardScreen} />
            <Stack.Group screenOptions={{headerShown: true}}>
              <Stack.Screen name={SCREENS.AddCustomer} component={AddCustomerScreen}  />
              <Stack.Screen name={SCREENS.Barcode} component={BarCodeScanner} />
              <Stack.Screen name={SCREENS.ListCustomer} component={ListCustomer}/>
              <Stack.Screen name={SCREENS.ListOrder} component={ListOrder} />
              <Stack.Screen name={SCREENS.AddOrder} component={AddOrder} />
              <Stack.Screen name={SCREENS.AddNotification} component={AddNotification} />
            </Stack.Group>
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

