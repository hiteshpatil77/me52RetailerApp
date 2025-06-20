import React, {useState} from 'react';
import {View, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {useTheme} from '../theme/ThemeProvider';
import {Card} from '../components/Card';
import {Text} from '../components/Text';
import {Button} from '../components/Button';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const USER_NAME = 'Admin';

const statsData = [
  {title: 'Total Users', value: 7850, color: 'primary'},
  {title: 'Active', value: 900, color: 'accent'},
  {title: 'Inactive', value: 700, color: 'border'},
  {title: 'Blocked', value: 900, color: 'error'},
];

const keysData = [
  {title: 'Used', value: 900},
  {title: 'Unused', value: 900},
  {title: 'Expired', value: 900},
  {title: 'Total', value: 900},
];

const notificationsData = [
  {title: 'Scheduled Marketing Notification', value: 900},
  {title: 'Email Scheduled Notifications', value: 900},
  {title: 'Upcoming Notifications', value: 900},
];

const tabs = ['FAQs', 'Support'];

const StatsCard = ({title, value, color}: {title: string; value: number; color?: string}) => {
  const {colors} = useTheme();
  return (
    <Card style={[styles.statsCard, {borderLeftWidth: 5, borderLeftColor: color ? colors[color] : colors.primary}]}> 
      <Text variant="caption" style={styles.statsTitle}>{title}</Text>
      <Text variant="heading">{value}</Text>
    </Card>
  );
};

const NotificationItem = ({title, value}: {title: string; value: number}) => {
  const {colors} = useTheme();
  return (
    <Card style={styles.notificationCard}>
      <Text variant="body">{title}</Text>
      <Text variant="heading" style={{fontSize: 18, color: colors.primary}}>{value}</Text>
    </Card>
  );
};

const Tabs = ({active, setActive}: {active: number; setActive: (i: number) => void}) => {
  const {colors, theme} = useTheme();
  return (
    <View style={styles.tabsRow}>
      {tabs.map((tab, i) => (
        <TouchableOpacity
          key={tab}
          style={[styles.tabBtn, active === i && {borderBottomColor: colors.primary, borderBottomWidth: 3}]}
          onPress={() => setActive(i)}
        >
          <Text variant="body" style={{color: active === i ? colors.primary : colors.text}}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export const AdminDashboardScreen = () => {
  const {colors, theme} = useTheme();
  const [tab, setTab] = useState(0);

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}> 
      {/* Header */}
      <View style={[styles.header, {backgroundColor: colors.card}]}> 
        <Text variant="heading" style={styles.appTitle}>Marketing APP KERNO</Text>
        <View style={styles.headerRight}>
          <Text variant="body" style={styles.greeting}>Welcome Back, {USER_NAME}</Text>
          <TouchableOpacity style={styles.menuBtn}>
            <Icon name="menu" size={28} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Dashboard Summary */}
        <View style={styles.statsRow}>
          {statsData.map((s, i) => (
            <StatsCard key={s.title} title={s.title} value={s.value} color={s.color} />
          ))}
        </View>
        <Button title="+ Add User" onPress={() => {}} fullWidth style={styles.addUserBtn} />
        {/* Keys Section */}
        <Text variant="heading" style={styles.sectionTitle}>Keys</Text>
        <View style={styles.keysRow}>
          {keysData.map(k => (
            <StatsCard key={k.title} title={k.title} value={k.value} />
          ))}
        </View>
        {/* Notifications Section */}
        <Text variant="heading" style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.notificationsRow}>
          {notificationsData.map(n => (
            <NotificationItem key={n.title} title={n.title} value={n.value} />
          ))}
        </View>
        {/* Tabs Section */}
        <Tabs active={tab} setActive={setTab} />
        <Card style={styles.tabContent}>
          {tab === 0 ? (
            <Text variant="body">FAQs content goes here...</Text>
          ) : (
            <Text variant="body">Support content goes here...</Text>
          )}
        </Card>
        {/* Footer */}
        <Text variant="caption" style={styles.footer}>© etgywrite 2025 | Reserved by mrsz</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 18,
    elevation: 2,
    borderBottomWidth: 1,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFC107',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    marginRight: 12,
    fontSize: 16,
  },
  menuBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statsCard: {
    flex: 1,
    minWidth: 140,
    margin: 4,
    alignItems: 'center',
    padding: 16,
  },
  statsTitle: {
    marginBottom: 2,
    fontWeight: '600',
  },
  addUserBtn: {
    marginVertical: 10,
  },
  sectionTitle: {
    marginTop: 18,
    marginBottom: 6,
    fontSize: 18,
  },
  keysRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  notificationsRow: {
    flexDirection: 'column',
    marginBottom: 8,
  },
  notificationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
    padding: 12,
  },
  tabsRow: {
    flexDirection: 'row',
    marginTop: 18,
    marginBottom: 2,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabContent: {
    marginTop: 8,
    padding: 16,
  },
  footer: {
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 8,
    color: '#757575',
  },
});
