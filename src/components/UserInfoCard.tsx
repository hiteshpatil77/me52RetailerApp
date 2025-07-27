import React from 'react';
import { View, StyleSheet, TouchableOpacity, TextStyle, Image } from 'react-native';
import { Card } from './Card';
import { Text } from './Text';
import { Button } from './Button';
import { useTheme } from '../theme/ThemeProvider';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Dot from './Dot';
import CircularChart from './CricularChart';
import UserDashboard from "../assets/user icon.svg"
import { scaleSM, verticalScaleSM } from '../utility/helpers';
import UserInfoIcon from '../styles/UserInfo';
// import CircularChart from './CricularChart';

interface UserInfoCardProps {
  userName?: string;
  totalAmount: number;
  stats: { active: number; inactive: number; blocked: number, uninstall: number };
  onUserList: () => void;
  onAddUser: () => void;
}

export const UserInfoCard = ({
  userName,
  totalAmount,
  stats,
  onUserList,
  onAddUser,
}: UserInfoCardProps) => {
  const { colors, theme } = useTheme();

  const UserIcon = React.memo(() => (<UserDashboard />))

  return (
    <View style={styles.wrapper}>
      {userName && <Text variant="heading" style={styles.welcome}>Welcome Back, <Text style={{ color: colors.primary }}>{userName}</Text></Text>}
      <Card style={styles.card}>
        {/* Top Row */}
        <View style={[styles.container]}>
          <View style={styles.topRow}>
            <View style={styles.usersLabelRow}>
              <Image
                source={require("../assets/user_icon_card.png")}
                style={{ marginRight: scaleSM(6) }}
                width={scaleSM(40)}
                height={verticalScaleSM(40)} />
              <Text variant="body" style={styles.usersLabel}>Users</Text>
            </View>
            {/* <Text variant="body" style={[styles.totalLabel, {color: colors.primary}]}>TOTAL: <Text style={[{fontWeight: 'bold'} as TextStyle]}>₹{totalAmount.toLocaleString()}</Text></Text> */}
          </View>
          {/* Middle Grid */}
          <View style={styles.statsRow}>
            {/* First row */}
            <View>
              <View style={[styles.dotContainer, { justifyContent: 'space-between', width: 100, marginBottom: 10 }]}>
                {/* Active */}
                <View>
                  <View style={[styles.dotContainer]}>
                    <Dot color={colors.mediumOrange} />
                    <Text variant='caption' style={{ marginLeft: 10 }}>{stats.active}</Text>
                  </View>
                  <Text style={[styles.fontSize10]}>Active</Text>
                </View>
                {/* Inactive */}
                <View>
                  <View style={[styles.dotContainer]}>
                    <Dot color={colors.darkerOrange} />
                    <Text variant='caption' style={{ marginLeft: 10 }}>{stats.inactive}</Text>
                  </View>
                  <Text style={[styles.fontSize10]}>Inactive</Text>
                </View>
              </View>
              <View style={[styles.dotContainer, { justifyContent: 'space-between', width: 100 }]}>
                {/* Active */}
                <View>
                  <View style={[styles.dotContainer]}>
                    <Dot color={colors.mediumOrange} />
                    <Text variant='caption' style={{ marginLeft: 10 }}>{stats.blocked}</Text>
                  </View>
                  <Text style={[styles.fontSize10]}>Block</Text>
                </View>
                {/* Inactive */}
                <View>
                  <View style={[styles.dotContainer]}>
                    <Dot color={colors.mediumOrange} />
                    <Text variant='caption' style={{ marginLeft: 10 }}>{stats.uninstall ?? 100}</Text>
                  </View>
                  <Text style={[styles.fontSize10]}>Uninstall</Text>
                </View>
              </View>
            </View>
            <CircularChart data={[
              { value: 3760, color: '#EA7600' },  // 47%
              { value: 3200, color: '#FF8F1C' },  // 40%
              { value: 1840, color: '#FFA850' },  // 23%
              { value: 1600, color: '#FFC284' },  // 20%
            ]} />
            {/* Second row */}
            {/* <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: colors.primary}]}> 
              <Icon name="account-check" size={20} color={colors.primary} />
              <Text variant="caption" style={styles.statLabel}>Active</Text>
              <Text variant="heading" style={styles.statValue}>{stats.active}</Text>
            </View>
            <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: colors.accent}]}> 
              <Icon name="account-off" size={20} color={colors.accent} />
              <Text variant="caption" style={styles.statLabel}>Inactive</Text>
              <Text variant="heading" style={styles.statValue}>{stats.inactive}</Text>
            </View>
            <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: colors.error}]}> 
              <Icon name="account-cancel" size={20} color={colors.error || '#D32F2F'} />
              <Text variant="caption" style={styles.statLabel}>Blocked</Text>
              <Text variant="heading" style={styles.statValue}>{stats.blocked}</Text>
            </View> */}
          </View>
          {/* Separator */}
          {/* <View style={[styles.separator, {backgroundColor: colors.border}]} /> */}
          {/* Bottom Row */}
          <View style={styles.bottomRow}>
            <Button variant='darker' onPress={onAddUser} title='Add User' style={{ width: 100, marginRight: 12 }} smaller={true} />
            <Button variant='outline_darker' onPress={onUserList} title='User List' style={{ width: 100, marginRight: 12 }} smaller={true} />
            {/* <View style={styles.verticalDivider} /> */}
            {/* <TouchableOpacity onPress={onAddUser} style={styles.bottomBtn}>
              <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>Add User</Text>
            </TouchableOpacity> */}
          </View>
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 2, // reduced from 8 to 2 for less space below UserInfoCard
    // paddingHorizontal: 16,
  },
  welcome: {
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
    fontSize: 22,
    letterSpacing: 0.5,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    padding: 12,
    borderRadius: 20,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowColor: '#000',
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  usersLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  usersLabel: {
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 0.5,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8
  },
  totalLabel: {
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 4,
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
    paddingTop: 10,
    paddingBottom: 2,
    borderRadius: 12,
    borderWidth: 1.5,
    minWidth: 90,
    backgroundColor: '#FFF8E1',
  },
  statLabel: {
    marginTop: 2,
    marginBottom: 2,
    fontWeight: '600',
    fontSize: 14,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 2,
  },
  separator: {
    height: 1,
    marginVertical: 10,
    width: '100%',
    opacity: 0.5,
  },
  bottomRow: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'stretch',
    marginTop: 2,
    marginBottom: 2,
  },
  bottomBtn: {
    paddingTop: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  bottomAction: {
    fontWeight: '700',
    textAlign: 'center',
    marginHorizontal: 8,
    minWidth: 70,
  },
  link: {
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
    alignSelf: 'center',
    minWidth: 70,


  },
  verticalDivider: {
    width: 1,
    height: 28,
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFA000',
    opacity: 0.6,
  },
  container: {
    paddingLeft: 25,
    paddingRight: 25
  },
  dotContainer: {
    flexDirection: 'row'
  },
  fontSize10: {
    fontSize: 10
  }
});
