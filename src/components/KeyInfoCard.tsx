import React from 'react';
import {View, StyleSheet, TouchableOpacity, TextStyle} from 'react-native';
import {Card} from './Card';
import {Text} from './Text';
import {useTheme} from '../theme/ThemeProvider';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface KeyInfoCardProps {
  totalAmount: number;
  stats: { unused: number; used: number; expiral: number };
  onManageKey: () => void;
  onOrderKey: () => void;
}

export const KeyInfoCard = ({
  totalAmount,
  stats,
  onManageKey,
  onOrderKey,
}: KeyInfoCardProps) => {
  const {colors, theme} = useTheme();
  return (
    <View style={styles.wrapper}>
      <Card style={styles.card}>
        {/* Top Row */}
        <View style={styles.topRow}>
          <View style={styles.labelRow}>
            <Icon name="key-variant" size={22} color={colors.primary} style={{marginRight: 6}} />
            <Text variant="body" style={styles.label}>KEYS</Text>
          </View>
          <Text variant="body" style={[styles.totalLabel, {color: colors.primary}]}>TOTAL: <Text style={[{fontWeight: 'bold'} as TextStyle]}>₹{totalAmount.toLocaleString()}</Text></Text>
        </View>
        {/* Middle Grid */}
        <View style={styles.statsRow}>
          <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: '#43A047'}]}>
            <Icon name="key-outline" size={20} color={'#43A047'} />
            <Text variant="caption" style={[styles.statLabel, {color: '#43A047'}]}>Unused</Text>
            <Text variant="heading" style={styles.statValue}>{stats.unused}</Text>
          </View>
          <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: '#1976D2'}]}>
            <Icon name="key" size={20} color={'#1976D2'} />
            <Text variant="caption" style={[styles.statLabel, {color: '#1976D2'}]}>Used</Text>
            <Text variant="heading" style={styles.statValue}>{stats.used}</Text>
          </View>
          <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: '#D32F2F'}]}>
            <Icon name="key-remove" size={20} color={'#D32F2F'} />
            <Text variant="caption" style={[styles.statLabel, {color: '#D32F2F'}]}>Expiral</Text>
            <Text variant="heading" style={styles.statValue}>{stats.expiral}</Text>
          </View>
        </View>
        {/* Separator */}
        <View style={[styles.separator, {backgroundColor: colors.border}]} />
        {/* Bottom Row */}
        <View style={styles.bottomRow}>
          <TouchableOpacity onPress={onManageKey} style={styles.bottomBtn}>
            <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>Manage Key</Text>
          </TouchableOpacity>
          <View style={styles.verticalDivider} />
          <TouchableOpacity onPress={onOrderKey} style={styles.bottomBtn}>
            <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>Order Key</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 16,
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
