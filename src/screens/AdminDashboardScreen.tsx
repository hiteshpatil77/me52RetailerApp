import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated, Dimensions, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';
import { Text } from '../components/Text';
import { useNavigation, NavigationProp, CommonActions } from '@react-navigation/native';

import { ProfileIcon } from '../components/ProfileIcon';
import { ImageSlider } from '../components/ImageSlider';
import { UserInfoCard } from '../components/UserInfoCard';
import { KeyInfoCard } from '../components/KeyInfoCard';
import { NotificationInfoCard } from '../components/NotificationInfoCard';
import { FaqSupportCard } from '../components/FaqSupportCard';
import { CustomerStackParamList, SCREENS } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';
import { SCREEN_WIDTH } from '../constant';
import Footer from '../components/Footer';
import SearchInput from '../components/SearchInput';
import { MobilType } from '../components/MobileType';
import { NavigatorScreenParams } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.7;
const MENU_ITEMS = [
  { label: 'Profile', icon: 'account' },
  { label: 'Settings', icon: 'cog' },
  { label: 'List of Users', icon: 'account-group' },
];

const DISTRIBUTOR_NAME = 'Distributor Co.';

type RootDrawerParamList = {
  AdminDashboard: undefined;
  FAQ: undefined;
  Support: undefined;
  AddCustomer: undefined;
  ListCustomer: undefined;
  AddOrder: undefined;
  ListOrder: undefined;
  AddNotification: undefined;
  ListNotification: undefined
  Customer: NavigatorScreenParams<CustomerStackParamList>
};

export const AdminDashboardScreen = () => {
  const { colors } = useTheme();
  const { users } = useAuth()
  const navigation = useNavigation<NavigationProp<any>>();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("")
  const drawerAnim = useState(new Animated.Value(-DRAWER_WIDTH))[0];

  const openDrawer = () => {
    setDrawerOpen(true);
    Animated.timing(drawerAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };
  const closeDrawer = () => {
    Animated.timing(drawerAnim, {
      toValue: -DRAWER_WIDTH,
      duration: 250,
      useNativeDriver: false,
    }).start(() => setDrawerOpen(false));
  };

  const onSearchChange = () => {

  }

  const onScreenNavigation = (parentScreen: string, screen: string) => {
    navigation.navigate(parentScreen, { screen: screen })
    setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: parentScreen,
              state: {
                routes: [
                  {
                    name: screen
                  }
                ]
              }
            }
          ]
        })
      )
    }, 100)
  }

  return (
    <View style={[styles.root]}>
      {/* Navigation Drawer */}
      {drawerOpen && (
        <TouchableOpacity style={styles.drawerOverlay} activeOpacity={1} onPress={closeDrawer} />
      )}
      <View style={{ position: 'absolute', backgroundColor: colors.tabColor, width: SCREEN_WIDTH, height: 200, zIndex: -100 }}></View>
      <Animated.View style={[styles.drawer, { left: drawerAnim, backgroundColor: colors.card }]}>
        <View style={[styles.drawerHeader]}>
          <Image source={require('../assets/habito_f.jpg')} style={styles.logo} />
          <Text variant="heading" style={styles.distributor}>{DISTRIBUTOR_NAME}</Text>
        </View>
        <View style={styles.menuList}>
          {MENU_ITEMS.map(item => (
            <TouchableOpacity key={item.label} style={styles.menuItem}>
              <Text variant="body">{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
      {/* Top Bar */}
      {/* <View style={[styles.topBar, {backgroundColor: colors.card}]}> 
        <TouchableOpacity onPress={openDrawer} style={styles.hamburgerBtn}>
          <View style={[styles.hamburgerLine, {backgroundColor: colors.primary}]} />
          <View style={[styles.hamburgerLine, {backgroundColor: colors.primary}]} />
          <View style={[styles.hamburgerLine, {backgroundColor: colors.primary}]} />
        </TouchableOpacity>
        <View style={styles.centerTitle}>
          <Text variant="heading" style={styles.appTitle}>ME52</Text>
        </View>
        <View style={styles.profileIconWrap}>
          <ProfileIcon size={40} />
        </View>
      </View> */}
      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={{ paddingLeft: 25, paddingRight: 25 }} showsVerticalScrollIndicator={false}>
        {/* Image Slider */}
        <ImageSlider />
        <SearchInput leftIcon={true} value={search} onSearchInput={onSearchChange} placeholder='Search Users...' />
        {/* User Info Section */}
        <MobilType onAndroid={() => { }} oniOS={() => { }} />
        <UserInfoCard
          // userName={users.name as string ?? "Admin"}
          totalAmount={123456}
          stats={{ active: 900, inactive: 700, blocked: 900, uninstall: 200 }}
          onUserList={() => onScreenNavigation(SCREENS.Customer, SCREENS.ListCustomer)}
          onAddUser={() => onScreenNavigation(SCREENS.Customer, SCREENS.AddCustomer)}
        />
        {/* Key Info Section */}
        <KeyInfoCard
          totalAmount={50000}
          stats={{ unused: 120, used: 80, expiral: 10 }}
          onManageKey={() => onScreenNavigation(SCREENS.Order, SCREENS.AddEditOrder)}
          onOrderKey={() => onScreenNavigation(SCREENS.Order, SCREENS.ListOrder)}
        />
        {/* Notification Info Section */}
        <NotificationInfoCard
          totalAmount={25000}
          stats={{ marketing: 5, emi: 3 }}
          onManageNotification={() => onScreenNavigation(SCREENS.Notification, SCREENS.ListNotification)}
          onAddNotification={() => onScreenNavigation(SCREENS.Notification, SCREENS.AddEditNotification)}
        />
        {/* FAQ & Support Card */}
        <FaqSupportCard
          onFaq={() => navigation.navigate(SCREENS.FAQ as keyof RootDrawerParamList)}
          onSupport={() => navigation.navigate(SCREENS.Support as keyof RootDrawerParamList)}
        />
        {/* ...other dashboard content can go here... */}
        <Footer />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 14,
    elevation: 2,
    borderBottomWidth: 1,
  },
  hamburgerBtn: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamburgerLine: {
    width: 28,
    height: 3,
    borderRadius: 2,
    marginVertical: 2,
  },
  centerTitle: {
    flex: 1,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFC107',
  },
  profileIconWrap: {
    marginLeft: 8,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    zIndex: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 2, height: 0 },
    shadowRadius: 8,
  },
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0006',
    zIndex: 9,
  },
  drawerHeader: {
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderColor: '#FFC10744',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 18,
    marginBottom: 8,
    backgroundColor: '#FFC10722',
  },
  distributor: {
    fontSize: 18,
    color: '#FFC107',
    fontWeight: 'bold',
  },
  menuList: {
    marginTop: 24,
  },
  menuItem: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
});
