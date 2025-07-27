import { StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle } from "react-native"
import { useTheme } from "../theme/ThemeProvider"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import { SCREENS } from "../navigation/AppNavigator"
import { borderRadius, boxShadow } from "../styles/styles"

interface BarcodeInputProps {
    value: string,
    label?: string
    onChangeText: (text: string) => void
    placeholder?: string
    error?: string
    style?: ViewStyle,
    readonly?: boolean,
    secureTextEntry?: boolean,
    name?: string,
    iconReadonly?: boolean
}

interface RootDrawerParamList {
    Barcode: {params: {key: string}, screen: any}
}

function BarcodeInput({value, label, onChangeText, readonly, error, secureTextEntry, style, placeholder, name, iconReadonly}: BarcodeInputProps){
      const navigation = useNavigation<NavigationProp<RootDrawerParamList>>();
    const { colors, theme } = useTheme()
    
    const openBarcodeScanner = () => {
        console.log("Open barcode scanner here ")
        navigation.navigate(SCREENS.Customer as keyof RootDrawerParamList, { screen: SCREENS.Barcode, params: {key: name as string}})
    }
    
    return (
    <View style={{...style, height: 51}}>
      {label && <Text style={[styles.label, {color: colors.text}]}>{label}</Text>}
      <View style={[styles.barcodeContainer]}>
        <TextInput
            value={value}
            readOnly={readonly}
            onChangeText={(e) => onChangeText(e)}
            placeholder={placeholder}
            placeholderTextColor={theme === 'dark' ? '#BDBDBD' : colors.textDarker}
            secureTextEntry={secureTextEntry}
            style={[
            styles.input,
            {
                backgroundColor: theme === 'dark' ? '#232323' : '#FFF',
                color: colors.text,
                // borderColor: error ? colors.error : colors.border,
                // shadowColor: theme === 'dark' ? colors.primary : undefined,
            }, boxShadow, borderRadius
            ]}
        />
        <TouchableOpacity style={[styles.icon]} activeOpacity={0.8} onPress={openBarcodeScanner} disabled={iconReadonly}>
            <Icon name="barcode" size={36} color={colors.border}/>
        </TouchableOpacity>
      </View>
      {error && <Text style={[styles.error, {color: colors.error}]}>{error}</Text>}
    </View>
    )
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontWeight: '600',
    fontSize: 15,
  },
  input: {
    // borderWidth: 1,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 20,
    fontSize: 16,
    marginBottom: 2,
    width: "100%"
  },
  error: {
    marginTop: 2,
    fontSize: 13,
  },
  barcodeContainer: {
    flexDirection: "row",
    height: 51
  },
  icon: {
    zIndex: 100,
    position: 'absolute',
    right: '5%',
    top: '15%',
  }
});

export default BarcodeInput