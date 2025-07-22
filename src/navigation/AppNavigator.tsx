import React, { useEffect, useState } from 'react';
import { NavigationContainer, NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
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
import { Image, TouchableOpacity, View } from 'react-native';
import ListNotification from '../screens/ListNotifications';
import Profile from "../assets/inscreen_profile.svg"
import NotificationIcon from "../assets/inscreen_notification.svg"
import { scaleSM, verticalScaleSM } from '../utility/helpers';
// Import your FAQ and Support screens here
// import { FAQScreen } from '../screens/FAQScreen';
// import { SupportScreen } from '../screens/SupportScreen';

export const SCREENS = {
  Login: 'Login',
  AdminDashboard: 'Home',
  FAQ: 'FAQ',
  Support: 'Support',
  AddCustomer: 'AddCustomer',
  Barcode: 'Barcode',
  ListCustomer: 'Users',
  AddOrder: 'AddOrder',
  ListOrder: 'Orders',
  AddNotification: 'AddNotification',
  ListNotification: 'ListNotification',
  Customer: 'Customer',
  Order: 'Order',
  Notification: 'Marketing'
  
};

export type CustomerStackParamList = {
  AddCustomer: undefined;
  ListCustomer: undefined;
  Barcode: undefined
};

export type OrderStackParamList = {
  AddOrder: undefined;
  ListOrder: undefined;
};

export type NotificationStackParamList = {
  AddNotifiction: undefined;
  ListNotification: undefined;
};

export type TabParamList = {
  Customer: NavigatorScreenParams<CustomerStackParamList>;
  Order: NavigatorScreenParams<OrderStackParamList>;
  Notification: NavigatorScreenParams<NotificationStackParamList>;
  AdminDashboard: undefined;
  FAQ: undefined;
  // other tabs...
};

const Stack = createNativeStackNavigator();
const CustomerStackNav = createNativeStackNavigator<CustomerStackParamList>()
const OrderStackNav = createNativeStackNavigator<OrderStackParamList>()
const NotificationStackNav = createNativeStackNavigator<NotificationStackParamList>()
const Tab = createBottomTabNavigator()

const CustomerStack = () => {
  return (<CustomerStackNav.Navigator initialRouteName={SCREENS.ListCustomer as keyof CustomerStackParamList} screenOptions={{headerShown: false}}>
    <CustomerStackNav.Screen name={SCREENS.ListCustomer as keyof CustomerStackParamList} component={ListCustomer} options={{headerShown: true}}></CustomerStackNav.Screen>
    <CustomerStackNav.Screen name={SCREENS.AddCustomer as keyof CustomerStackParamList} component={AddCustomerScreen} options={{
      headerShown: true
    }}></CustomerStackNav.Screen>
    <CustomerStackNav.Screen name={SCREENS.Barcode as keyof CustomerStackParamList} component={BarCodeScanner} options={{headerShown: true}} /> 
  </CustomerStackNav.Navigator>)
}

const OrderStack = () => {
  return (
    <OrderStackNav.Navigator initialRouteName={SCREENS.ListOrder as keyof OrderStackParamList}>
      <OrderStackNav.Screen name={SCREENS.ListOrder as keyof OrderStackParamList} component={ListOrder}/>
      <OrderStackNav.Screen name={SCREENS.AddOrder as keyof OrderStackParamList} component={AddOrder} />
    </OrderStackNav.Navigator>
  )
}

const NotificationStack = () => {
  return (
    <NotificationStackNav.Navigator initialRouteName={SCREENS.ListNotification as keyof NotificationStackParamList} screenOptions={{headerShown: false}}>
      <NotificationStackNav.Screen name={SCREENS.ListNotification as keyof NotificationStackParamList} component={ListNotification} options={{headerShown: true}} />
      <NotificationStackNav.Screen name={SCREENS.AddNotification as keyof NotificationStackParamList} component={AddNotification} options={{headerShown: true}} />
    </NotificationStackNav.Navigator>
  )
}

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{
      tabBarStyle: {
        backgroundColor: "#3C4049",
        height: 100,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 10
      },
      tabBarActiveTintColor: "#F39314",
      tabBarInactiveTintColor: "#FFFFFF",
      headerShown: false
    }}>
      <Tab.Group screenOptions={{headerShown: true}}>
        <Tab.Screen name={SCREENS.AdminDashboard} component={AdminDashboardScreen} options={{
          tabBarIcon: ({focused, color, size}) => {
            return <Image source={require("../assets/home_icon.png")} style={{tintColor: color}} />
          },
          headerTitle: '',
          headerStyle: {
            backgroundColor: "#3C4049",
            alignItems: 'flex-start',
            elevation: 0
          },
          headerLeft: () => (
            <View style={{width:scaleSM(150), height: verticalScaleSM(50)}}>
              <Image source={require("../assets/ME_SECURE_LOGO.png")} resizeMode='contain' style={{width: "100%", height: "100%"}} />
            </View>
          ),
          
          headerRight: () => (
            <View style={{flexDirection: "row"}}>
              <TouchableOpacity activeOpacity={0.8} onPress={() => console.log("Notification clicked")}>
                {/* <Image source={require("../assets/notification_icon.png")} width={30} height={30} style={{}} /> */}
                <NotificationIcon width={scaleSM(30)} height={verticalScaleSM(30)}/>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.8} onPress={() => console.log("Profile clicked")}>
                {/* <Profile style={{marginLeft: scaleSM(10), marginRight: scaleSM(10)}}/> */}
                <Image source={require("../assets/profile_top_icon.png")} style={{marginRight: scaleSM(25), marginLeft: scaleSM(10), width: scaleSM(30), height: verticalScaleSM(30)}} />
              </TouchableOpacity>
            </View>
          )
        }} />
      </Tab.Group>
      <Tab.Screen name={SCREENS.Notification} component={NotificationStack}  options={{
        tabBarIcon: ({focused, color, size}) => {
          return <Image source={require("../assets/marketing_icon.png")} style={{width: size, height: size, tintColor: color}} />
        },
      }} />
      <Tab.Screen name={SCREENS.Order} component={OrderStack} options={{
        tabBarIcon: ({focused, color, size}) => {
          return <Image source={require("../assets/order_icon.png")} style={{width: size, height: size, tintColor: color}} />
        }
      }} />
      <Tab.Screen name={SCREENS.Customer} component={CustomerStack} options={{
        tabBarIcon: ({focused, color, size}) => {
          return <Image source={require("../assets/users_icon.png")} style={{tintColor: color}} />
        },
      }} />
    </Tab.Navigator>
  )
}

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
          // <Stack.Group>
          <Stack.Screen name='MainTabs' component={TabNavigator}/>
              
          // </Stack.Group> 
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

