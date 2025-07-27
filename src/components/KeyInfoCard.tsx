import React from 'react';
import {View, StyleSheet, TouchableOpacity, TextStyle, Image} from 'react-native';
import {Card} from './Card';
import {Text} from './Text';
import {useTheme} from '../theme/ThemeProvider';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Dot from './Dot';
import { Button } from './Button';
import CircularChart from './CricularChart';
import KeysDashboard from "../assets/keys icon.svg"
import { scaleSM, verticalScaleSM } from '../utility/helpers';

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
        <View style={[styles.container]}>
        <View style={styles.topRow}>
          <View style={styles.labelRow}>
            <Image source={require("../assets/key_icon_card.png")} style={{marginRight: scaleSM(6), width: scaleSM(40), height: verticalScaleSM(40)}} />
            <Text variant="body" style={styles.label}>Keys</Text>
          </View>
        </View>
        {/* Middle Grid */}
        <View style={styles.statsRow}>
          <View>
            <View style={[styles.dotContainer, {justifyContent: 'space-between', width: 100, marginBottom: 10}]}>
              {/* Active */}
              <View>
                <View style={[styles.dotContainer]}>
                  <Dot color={colors.mediumOrange}/>
                  <Text variant='caption' style={{marginLeft: 10}}>{stats.used}</Text>
                </View>
                <Text style={[styles.fontSize10]}>Used</Text>
              </View>
              {/* Inactive */}
              <View>
                <View style={[styles.dotContainer]}>
                  <Dot color={colors.darkerOrange}/>
                  <Text variant='caption' style={{marginLeft: 10}}>{stats.unused}</Text>
                </View>
                <Text style={[styles.fontSize10]}>Unused</Text>
              </View>
            </View>
            <View style={[styles.dotContainer, {justifyContent: 'space-between', width: 100}]}>
              {/* Active */}
              <View>
                <View style={[styles.dotContainer]}>
                  <Dot color={colors.mediumOrange}/>
                  <Text variant='caption' style={{marginLeft: 10}}>{stats.expiral}</Text>
                </View>
                <Text style={[styles.fontSize10]}>Expired</Text>
              </View>
            </View>
          </View>
          <CircularChart data={[
                { value: 3760, color: '#EA7600' },  // 47%
                { value: 3200, color: '#FF8F1C' },  // 40%
                { value: 1840, color: '#FFA850' },  // 23%
              ]}/>
          {/* <View style={[styles.statBlock, {backgroundColor: theme === 'dark' ? '#232323' : '#FFF8E1', borderColor: '#43A047'}]}>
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
          </View> */}
        </View>
        {/* Separator */}
        {/* <View style={[styles.separator, {backgroundColor: colors.border}]} /> */}
        {/* Bottom Row */}
        <View style={styles.bottomRow}>
          <Button variant='darker' onPress={onManageKey} title='Order Keys' style={{width: 100, marginRight: 12}} smaller={true} />
          <Button variant='outline_darker' onPress={onOrderKey} title='Manage Keys' style={{width: 120, marginRight: 12}} smaller={true} />
          {/* <TouchableOpacity onPress={onManageKey} style={styles.bottomBtn}>
            <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>Manage Key</Text>
          </TouchableOpacity>
          <View style={styles.verticalDivider} />
          <TouchableOpacity onPress={onOrderKey} style={styles.bottomBtn}>
            <Text variant="body" style={[styles.link, styles.bottomAction, {color: colors.primary}]}>Order Key</Text>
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
