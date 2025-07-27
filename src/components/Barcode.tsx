import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Alert,
  Dimensions,
  Linking,
  StyleSheet,
  Text,
  View,
  AppState,
  AppStateStatus,
} from 'react-native'
import type { AlertButton } from 'react-native'
import { Camera, useCameraDevice, useCodeScanner } from 'react-native-vision-camera'
import { useIsFocused, useNavigation } from '@react-navigation/core'
import { NavigationProp } from '@react-navigation/native'
import type { Code } from 'react-native-vision-camera'
import IonIcon from 'react-native-vector-icons/Ionicons'
import { PressableOpacity } from 'react-native-pressable-opacity'
import { Button } from './Button'
import { StatusBarBlurBackground } from '../views/StatusBarBlurBackground'
import { SCREENS } from '../navigation/AppNavigator'
import HeaderLeft from './HeaderLeft'

const SCREEN_WIDTH = Dimensions.get('window').width
const SCREEN_HEIGHT = Dimensions.get('window').height
const FRAME_SIZE = SCREEN_WIDTH

export const useIsForeground = (): boolean => {
  const [isForeground, setIsForeground] = useState(true)
  useEffect(() => {
    const onChange = (state: AppStateStatus): void => {
      setIsForeground(state === 'active')
    }
    const listener = AppState.addEventListener('change', onChange)
    return () => listener.remove()
  }, [])
  return isForeground
}

export default function BarCodeScanner({ route }: any): React.ReactElement {
  const navigation = useNavigation<NavigationProp<any>>()
  const [hasPermission, setHasPermission] = useState<boolean | null>(null)
  const formName = useRef<string | null>(null)

  useEffect(() => {
    (async () => {
      const status = await Camera.getCameraPermissionStatus()
      if (status === 'granted') {
        setHasPermission(true)
      } else {
        const newStatus = await Camera.requestCameraPermission()
        setHasPermission(newStatus === 'granted')
      }
    })()
  }, [])

  useEffect(() => {
    console.log("Route params ", route.params)
    if (route.params?.key) {
      formName.current = route.params?.key
    }
  }, [route.params])
  
  useLayoutEffect(() => {
      navigation.setOptions({
        title: 'Barcode Scanner',
        headerTransparent: true,
        headerLeft: () => (
          <HeaderLeft navigation={navigation} />
        )
      })
    }, [navigation])

  const device = useCameraDevice('back')
  const isFocused = useIsFocused()
  const isForeground = useIsForeground()
  const isActive = isFocused && isForeground

  const [torch, setTorch] = useState(false)
  const isShowingAlert = useRef(false)

  const onCodeScanned = useCallback((codes: Code[]) => {
    const value = codes[0]?.value
    if (!value || isShowingAlert.current) return
    
    isShowingAlert.current = true
    navigation.goBack()
    navigation.navigate(SCREENS.AddCustomer, {
      value: value,
      key: formName.current,
    })
  }, [])

  const codeScanner = useCodeScanner({
    codeTypes: ["ean-13", "code-128"],
    onCodeScanned,
    regionOfInterest: {
      x: (SCREEN_WIDTH - FRAME_SIZE) / 2,
      y: (SCREEN_HEIGHT - (FRAME_SIZE - 150)) / 2,
      width: FRAME_SIZE,
      height: FRAME_SIZE - 150,
    },
  })

  if (hasPermission === false) {
    return (
      <View style={styles.centered}>
        <Text>Camera permission denied</Text>
        <Button
          title="Try Again"
          onPress={async () => {
            const newStatus = await Camera.requestCameraPermission()
            setHasPermission(newStatus === 'granted')
          }}
        />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {device && hasPermission && (
        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={isActive}
          torch={torch && device.hasFlash ? 'on' : 'off'}
          enableZoomGesture={true}
          codeScanner={codeScanner}
        />
      )}

      <StatusBarBlurBackground />

      {/* Torch Toggle */}
      <View style={styles.rightButtonRow}>
        <PressableOpacity
          style={styles.button}
          onPress={() => setTorch(!torch)}
          disabledOpacity={0.4}
        >
          <IonIcon name={torch ? 'flash' : 'flash-off'} color="white" size={24} />
        </PressableOpacity>
      </View>

      {/* Centered Scan Frame Overlay */}
      <View style={styles.overlay}>
        <View style={styles.scanFrame} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  button: {
    marginBottom: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(140, 140, 140, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightButtonRow: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
  overlay: {
    position: 'absolute',
    top: (SCREEN_HEIGHT - (FRAME_SIZE - 250)) / 2,
    left: (SCREEN_WIDTH - FRAME_SIZE) / 2,
    width: FRAME_SIZE,
    height: FRAME_SIZE - 250,
    borderWidth: 2,
    borderColor: '#00FF00',
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  scanFrame: {
    flex: 1,
    borderColor: '#00FF00',
    borderWidth: 2,
    borderRadius: 8,
  },
})
