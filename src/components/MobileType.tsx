import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card } from './Card';
import { Text } from './Text';
import { useTheme } from '../theme/ThemeProvider';
import LockIcon from "../assets/iphone_lock.svg"
interface FaqSupportCardProps {
  onAndroid: () => void;
  oniOS: () => void;
}

export const MobilType = ({ onAndroid, oniOS }: FaqSupportCardProps) => {
  const { colors } = useTheme();
  return (
    <View style={styles.wrapper}>
      <Card style={styles.card}>
        {/* <View style={styles.iconRow}> */}
          {/* <Icon name="headset" size={36} color={colors.primary} style={styles.icon} /> */}
          <TouchableOpacity onPress={onAndroid} style={styles.actionBtn} activeOpacity={0.7}>
            <Image source={require("../assets/android_icon.png")} style={{width: 32, height: 32}}/>
            <Text variant="body" style={[styles.actionText, { color: colors.darker }]}>Android</Text>
          </TouchableOpacity>
        {/* </View> */}
      </Card>
      <Card style={styles.card}>
        {/* <View style={styles.actionsRow}> */}
        <View style={styles.ribbon}>
            <Text style={styles.ribbonText}>{"COMING \n Soon"}</Text>
        </View>
          {/* <View style={styles.verticalDivider} /> */}
          <Image source={require("../assets/ios_icon.png")} style={{tintColor: "#000", width: 32, height: 32}}/>
          <TouchableOpacity onPress={oniOS} style={styles.actionBtn} activeOpacity={0.7}>
            <Text variant="body" style={[styles.actionText, { color: colors.darker }]}>iPhone</Text>
          </TouchableOpacity>
          {/* <LockIcon/> */}
          <Image source={require("../assets/lock_iphone.png")} style={{position: "absolute", right: "5%", top: "10%" ,width: 28, height: 28}} />
        {/* </View> */}
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
    flexDirection: 'row',
    width: "100%",
    marginLeft: -10
    // paddingHorizontal: 16,
  },
  card: {
    width: '45%',
    height: 120,
    // maxWidth: 420,
    padding: 30,
    marginRight: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    shadowColor: '#000',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  iconRow: {
    alignItems: 'center',
    marginBottom: 10,
  },
  icon: {
    marginBottom: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 2,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    // paddingVertical: 8,
  },
  actionText: {
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
  verticalDivider: {
    width: 1,
    height: 28,
    marginHorizontal: 8,
    alignSelf: 'center',
    backgroundColor: '#FFA000',
    opacity: 0.6,
  },
  ribbon: {
    position: 'absolute',
    top: '8%',
    left: '-35%',
    width: 100,
    backgroundColor: '#F79633',
    paddingVertical: 5,
    paddingHorizontal: '20%',
    transform: [{ rotate: '-44deg' }],
    zIndex: 10,
    elevation: 10,
  },
  
  ribbonText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
