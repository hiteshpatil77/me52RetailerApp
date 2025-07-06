import React from 'react';
import {View, StyleSheet, TouchableOpacity, TextStyle} from 'react-native';
import {Card} from './Card';
import {Text} from './Text';
import {Button} from './Button';
import {useTheme} from '../theme/ThemeProvider';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface UserInfoCardProps {
  userName: string;
  totalAmount: number;
  stats: { active: number; inactive: number; blocked: number };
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
  const {colors, theme} = useTheme();
  return (
    <View style={styles.wrapper}>
      <Text variant="heading" style={styles.welcome}>Welcome Back, <Text style={{color: colors.primary}}>{userName}</Text></Text>
      <Card style={styles.card}>
        {/* Top Row */}
        <View style={styles.topRow}>
          <View style={styles.usersLabelRow}>
            <Icon name="account-group" size={22} color={colors.primary} style={{marginRight: 6}} />
            <Text variant="body" style={styles.usersLabel}>USERS</Text>
          </View>
          <Text variant="body" style={[styles.totalLabel, {color: colors.primary}]}>TOTAL: <Text style={[{fontWeight: 'bold'} as TextStyle]}>₹{totalAmount.toLocaleString()}</Text></Text>
        </View>
        {/* Middle Grid */}
        <View style={styles.statsRow}>
          <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: colors.primary}]}> 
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
          </View>
        </View>
        {/* Separator */}
        <View style={[styles.separator, {backgroundColor: colors.border}]} />
        {/* Bottom Row */}
        <View style={styles.bottomRow}>
          <TouchableOpacity onPress={onUserList} style={styles.bottomBtn}>
            <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>User List</Text>
          </TouchableOpacity>
          <View style={styles.verticalDivider} />
          <TouchableOpacity onPress={onAddUser} style={styles.bottomBtn}>
            <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>Add User</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 16,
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
    shadowOpacity: 0.08,
    shadowRadius: 8,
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
    fontSize: 16,
    letterSpacing: 0.5,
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
    justifyContent: 'space-between',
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
    alignSelf:'center',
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
});
