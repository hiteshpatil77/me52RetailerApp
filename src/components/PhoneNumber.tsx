import { Fragment, useRef, useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { Image, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import CountryPicker, {
  Country,
  CountryCodeList,
  getCallingCode,
} from 'react-native-country-picker-modal';
import PhoneInput from 'react-native-phone-number-input';
import { borderRadius, boxShadow } from '../styles/styles';
import CaretDownWhite from "../assets/caret-down-white.svg"
interface PhoneumberProps {
  label?: string;
  error?: string;
  placeholder: string;
  onChangeText: (text: string, key?: string) => void;
  value: {
    countryCode: any;
    phoneNumber: string;
  };
  name?: {
    countryCode?: string;
    phoneNumber?: string;
  };
  style?: ViewStyle,
  readonly?: boolean
}

export default function PhoneNumber({
  label,
  error,
  onChangeText,
  placeholder,
  value,
  name,
  style,
  readonly
}: PhoneumberProps) {
  // const [isFocused, setIsFocused] = useState(false);
  const phoneInputRef = useRef<any>(null);
  const { colors, theme } = useTheme();

  const onCountryCodeChange = async (e: any, key?: string) => {
    onChangeText(e.cca2, key);
  };
  
  // console.log("Phone input value ", readonly)
  
  const showFakePlaceholder = value.phoneNumber.length < 1
  
  const renderDropdownImage = () => (
      // <Image source={require("../assets/caret-down-white.png")} style={{backgroundColor: "#fff", width: 16, height: 12, zIndex: -100}} resizeMode='contain' />
      <CaretDownWhite/>
  )
  
  return (
    <View style={[style]}>
      {label && (
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      )}
      <View>
        <PhoneInput
          ref={phoneInputRef}
          value={value.phoneNumber ?? ''}
          placeholder=' '
          defaultCode={value.countryCode}
          layout="first"
          disabled={readonly}
          onChangeText={e => onChangeText(e, name?.phoneNumber)}
          onChangeCountry={e => {
            onCountryCodeChange(e, name?.countryCode);
          }}
          // textInputProps={{
          //   onFocus: () => setIsFocused(true),
          //   onBlur: () => setIsFocused(false)
          //   // placeholder: placeholder
          // }}
          // autoFocus
          containerStyle={[
            styles.containerStyle,
            boxShadow, borderRadius,
            {
              backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
              // borderColor: error ? colors.error : colors.border,
              // shadowColor: theme === 'dark' ? colors.primary : undefined,
            },
          ]}
          textContainerStyle={styles.textContainerStyle}
          textInputStyle={styles.textInputStyle}
          codeTextStyle={[styles.codeTextStyle, {backgroundColor: colors.orange}]}
          flagButtonStyle={[styles.flagButtonStyle, {backgroundColor: colors.orange}]}
          // countryPickerButtonStyle={{backgroundColor: colors.orange}}
          renderDropdownImage={renderDropdownImage()}
        />
        {showFakePlaceholder && (
            <Text style={styles.placeholder}>{placeholder}</Text>
          )}
      </View>
      {error && (
        <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingBottom: 8,
  },
  callingCode: {
    marginHorizontal: 8,
    fontSize: 16,
  },
  label: {
    marginBottom: 6,
    fontWeight: '600',
    fontSize: 15,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    // padding: 12,
    fontSize: 16,
    marginBottom: 2,
    flex: 1,
  },
  error: {
    marginTop: 2,
    fontSize: 13,
  },
  containerStyle: {
    // borderWidth: 1,
    borderRadius: 10,
    width: '100%',
    height: 51,
  },
  textContainerStyle: {
    backgroundColor: 'transparent',
    paddingVertical: 0,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  textInputStyle: {
    fontSize: 16,
    paddingVertical: 0,
    marginLeft: 55
    
  },
  codeTextStyle: {
    fontSize: 16,
    position: 'absolute',
    height: 51,
    left: -18,
    paddingTop: 15,
    paddingLeft: 10,
    paddingRight: 10,
    color: "#fff",
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    justifyContent: "center"
  },
  flagButtonStyle: {
    position: 'absolute',
    // borderRa: 16,
    width: 20,
    height: 51,
    color: "#fff",
    left: 40,
    justifyContent: 'center',
    backgroundColor: "#fff"
  },
  placeholder: {
    position: 'absolute',
    top: '27%',
    left: '25%', // Adjust based on layout
    color: '#999',
    fontSize: 16,
  },
});
