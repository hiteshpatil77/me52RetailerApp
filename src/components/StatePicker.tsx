import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ViewStyle } from 'react-native';
import DropDownPicker, { ValueType } from 'react-native-dropdown-picker';
import { Country, State, City } from 'country-state-city';
import { useTheme } from '../theme/ThemeProvider';
import { borderRadius, boxShadow } from '../styles/styles';
import CaretDown from "../assets/caret-down.svg"
import CaretUp from "../assets/caret-up.svg"
import { scaleSM } from '../utility/helpers';


interface LocationPickerProps {
    error?: string,
    onChangeText: (text: any, key: string) => void,
    value: string,
    name?: string,
    readonly?: boolean
    parentValue: string,
    style?: ViewStyle
}


const StatePicker = ({error, onChangeText, value, name, readonly, parentValue, style}: LocationPickerProps) => {
  const [states, setStates] = useState([] as any);
//   const [cities, setCities] = useState([] as any);

//   const [selectedCountry, setSelectedCountry] = useState<any>('');
  const [selectedState, setSelectedState] = useState<any>('');
//   const [selectedCity, setSelectedCity] = useState<any>('');

//   const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
//   const [openCity, setOpenCity] = useState(false);
  
  const {colors, theme} = useTheme()
  
  useEffect(() => {
    // setTimeout(() => {
      if(parentValue){
        const allStates = State.getStatesOfCountry(parentValue as string).map((s) => ({
          label: s.name,
          value: s.isoCode,
        }));
        console.log("All state ", allStates)
        setStates(allStates && allStates.length !== 0 ? allStates : [{label: 'No State', value: undefined, disabled: true}]);
        if(value && typeof value == "string"){
          setSelectedState((value).toUpperCase())
        }
      }
    // }, 1100)
  }, [parentValue])

  // useEffect(() => {
  //   if (selectedCountry && openState) {
  //     const allStates = State.getStatesOfCountry(selectedCountry as string).map((s) => ({
  //       label: s.name,
  //       value: s.isoCode,
  //     }));
  //     setStates(allStates);
  //     onChangeText(null, 'state');
  //     setCities([]);
  //   }
  // }, [selectedCountry, openState]);

  // useEffect(() => {
  //   if (selectedCountry && selectedState && openCity) {
  //     const allCities = City.getCitiesOfState(selectedCountry as string, selectedState as string).map((c) => ({
  //       label: c.name,
  //       value: c.name,
  //     }));
  //     setCities(allCities);
  //     onChangeText(null, 'city')
  //   }
  // }, [selectedState, openCity]);
  // console.log("error is here ",   error)
  
  const loadState = (selectedCount: string) => {
    // if (selectedCountry) {
      // setStates({
      //   value: undefined,
      //   label: "Loading...",
      //   disabled: true
      // })
      if(!selectedCount){
        setStates([{
          label: 'Select Country',
          value: undefined,
          disabled: true
        }])
        return false
      }
      console.log("country ", selectedCount)
      const allStates = State.getStatesOfCountry(selectedCount as string).map((s) => ({
        label: s.name,
        value: s.isoCode,
      }));
      console.log(allStates)
      setStates(allStates && allStates.length !== 0 ? allStates : [{label: 'No State', value: undefined, disabled: true}]);
      onChangeText(allStates && allStates.length !== 0 ? null : 'no_state', 'state');
    // }
  }
  // console.log("Country error ", error, " values ", value, "readonly", readonly)
  
  return (
    <View style={[styles.container]}>

          {/* <Text style={[styles.label, {color: colors.text}]}>State</Text> */}
          <DropDownPicker
            open={openState}
            setOpen={setOpenState}
            value={selectedState}
            setValue={setSelectedState}
            items={states}
            placeholder="Select state"
            placeholderStyle={{color: colors.textDarker}}
            zIndex={2000}
            zIndexInverse={2000}
            listMode='MODAL'
            searchable
            disabled={readonly}
            searchPlaceholder='Search State'
            onOpen={() => loadState(parentValue as string)}
            modalProps={{
              animationType: 'slide',
              presentationStyle: 'pageSheet'
            }}
            modalContentContainerStyle={{
              backgroundColor: "#fff",
              borderWidth: 0,
              marginHorizontal: scaleSM(20),
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              flexGrow: 1,
              overflow: "hidden"
            }}
            searchContainerStyle={[{borderBottomWidth: 0, marginTop: scaleSM(15), padding: 0}]}
            searchTextInputStyle={[boxShadow, {borderWidth: 0, backgroundColor: "#fff", paddingHorizontal: scaleSM(15), paddingVertical: scaleSM(5), marginHorizontal: scaleSM(5)}]}
            onChangeValue={(e) => {
              if(e != value){
                onChangeText(e, 'state')
              }
            }}
            ArrowDownIconComponent={() => (
              <CaretDown/>
            )}
            ArrowUpIconComponent={() => (
              <CaretUp/>
            )}
            arrowIconContainerStyle={{
              marginRight: 20,
             }}
            style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                // borderColor: error && error.state ? colors.error : colors.border,
                // shadowColor: theme === 'dark' ? colors.primary : undefined,
                borderWidth: 0,
                // marginBottom: 10
              }, boxShadow, borderRadius]}
          />
          {error && <Text style={[{color: colors.error}]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
    // marginBottom: 20
    // minHeight: 100
  },
  label: {
    fontSize: 15,
    marginBottom: 6,
    fontWeight: '600',
  },
  codeText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StatePicker;
