import React from 'react';
import { View, StyleSheet, TouchableOpacity, TextStyle, Image } from 'react-native';
import { Card } from './Card';
import { Text } from './Text';
import { useTheme } from '../theme/ThemeProvider';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Dot from './Dot';
import { SCREEN_WIDTH } from '../constant';
import { Button } from './Button';
import UsageBar from './UsageBar';
import NotificationDashboard from "../assets/notification icon.svg"
import { scaleSM, verticalScaleSM } from '../utility/helpers';
interface NotificationInfoCardProps {
  totalAmount: number;
  stats: { marketing: number; emi: number };
  onManageNotification: () => void;
  onAddNotification: () => void;
}

export const NotificationInfoCard = ({
  totalAmount,
  stats,
  onManageNotification,
  onAddNotification,
}: NotificationInfoCardProps) => {
  const { colors, theme } = useTheme();
  return (
    <View style={styles.wrapper}>
      <Card style={styles.card}>
        {/* Top Row */}
        <View style={[styles.container]}>
          <View style={styles.topRow}>
            <View style={styles.labelRow}>
              {/* <NotificationDashboard/> */}
              <Image source={require("../assets/notification_icon_card.png")} style={{ marginRight: scaleSM(6), width: scaleSM(40), height: verticalScaleSM(40) }} />
              <Text variant="body" style={styles.label}>Notification</Text>
            </View>
          </View>
          {/* Middle Grid */}
          <View style={styles.statsRow}>
          <View style={[styles.dotContainer, {justifyContent: 'space-between', width: "100%", marginBottom: 10}]}>
              {/* Active */}
              <View>
                <View style={[styles.dotContainer]}>
                  <Dot color={colors.mediumOrange}/>
                  <Text variant='caption' style={{marginLeft: 10}}>{stats.marketing}</Text>
                </View>
                <Text style={[styles.fontSize10]}>Image Notifications</Text>
              </View>
              {/* Inactive */}
              <View>
                <View style={[styles.dotContainer]}>
                  <Dot color={colors.lightOrange}/>
                  <Text variant='caption' style={{marginLeft: 10}}>{stats.emi}</Text>
                </View>
                <Text style={[styles.fontSize10]}>Video Notification</Text>
              </View>
            </View>
            <UsageBar params1={stats.marketing} params2={stats.emi} />
            {/* <View style={[styles.statBlock, { backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: colors.primary }]}> 
              <Icon name="calendar-clock" size={20} color={colors.primary} />
              <Text variant="caption" style={styles.statLabel}>Schedule Marketing Notification</Text>
              <Text variant="heading" style={styles.statValue}>{stats.marketing}</Text>
            </View>
            <View style={[styles.statBlock, { backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: colors.accent }]}> 
              <Icon name="calendar-alert" size={20} color={colors.accent} />
              <Text variant="caption" style={styles.statLabel}>EMI Schedule Notification</Text>
              <Text variant="heading" style={styles.statValue}>{stats.emi}</Text>
            </View> */}
          </View>
          {/* Separator */}
          {/* <View style={[styles.separator, { backgroundColor: colors.border }]} /> */}
          {/* Bottom Row */}
          <View style={styles.bottomRow}>
            <Button variant='darker' onPress={onAddNotification} title='Schedule' style={{width: 100, marginRight: 12}} smaller={true} />
            <Button variant='outline_darker' onPress={onManageNotification} title='Manage Schedule' style={{width: 150, marginRight: 12}} smaller={true} />
            {/* <View style={styles.bottomActionWrap}>
              <TouchableOpacity onPress={onAddNotification} style={styles.bottomBtn}>
                <Text variant="body" style={[styles.link, styles.bottomAction, { color: colors.primary }]}>Add Notification</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.verticalDivider} />
            <View style={styles.bottomActionWrap}>
              <TouchableOpacity onPress={onManageNotification} style={styles.bottomBtn}>
                <Text variant="body" style={[styles.link, styles.bottomAction, { color: colors.primary }]}>Manage Notification</Text>
              </TouchableOpacity>
            </View> */}
          </View>
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
    // paddingHorizontal: 16,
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
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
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
    // flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 8,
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
    textAlign: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 2,
  },
  separator: {
    height: 1,
    marginTop: 5,
    marginBottom:8,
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
  bottomActionWrap: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomBtn: {
    paddingTop: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  bottomAction: {
    fontWeight: '700',
    textAlign: 'center',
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
    marginHorizontal: 8,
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
