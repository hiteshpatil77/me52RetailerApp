import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ViewStyle, InteractionManager } from 'react-native';
import DropDownPicker, { ValueType } from 'react-native-dropdown-picker';
import { Country, State, City } from 'country-state-city';
import { useTheme } from '../theme/ThemeProvider';
import { borderRadius, boxShadow } from '../styles/styles';
import CaretDown from "../assets/caret-down.svg"
import CaretUp from "../assets/caret-up.svg"
import { getCountry, scaleSM, verticalScaleSM } from '../utility/helpers';
import { useCountry } from '../context/Country';

interface LocationPickerProps {
    error?: string,
    onChangeText: (text: any, key: string) => void,
    value: string,
    name?: string,
    readonly?: boolean,
    style?: ViewStyle
}


const CountryPicker = ({error, onChangeText, value, name, readonly,style}: LocationPickerProps) => {
  
  const [countries, setCountries] = useState([] as any);
  // const [states, setStates] = useState([] as any);
  // const [cities, setCities] = useState([] as any);

  const [selectedCountry, setSelectedCountry] = useState<any>('');
  // const [selectedState, setSelectedState] = useState<any>('');
  // const [selectedCity, setSelectedCity] = useState<any>('');

  const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  
  const {colors, theme} = useTheme()
  const {country} = useCountry() 

  useEffect(() => {
    
    // setTimeout(() => {
      // const allCountries = Country.getAllCountries().map((c) => ({
      //   label: `${c.name}`,
      //   value: c.isoCode
      // }));
      // const country = getCountry()
      console.log("Country from context", country)
      setCountries(country);
      if(value && typeof value == "string" && selectedCountry !== value){
        console.log("Setting up country ", value, "all countries ", country)
        setSelectedCountry((value as string).toUpperCase())
      }
    // }, 1000)
    
  }, [value]);
  
  // useEffect(() => {
  //   if(selectedCountry){
  //     const allStates = State.getStatesOfCountry(selectedCountry as string).map((s) => ({
  //       label: s.name,
  //       value: s.isoCode,
  //     }));
  //     console.log("All state ", allStates)
  //     setStates(allStates && allStates.length !== 0 ? allStates : [{label: 'No State', value: undefined, disabled: true}]);
  //     if(value.state && typeof value.state == "string"){
  //       setSelectedState((value.state).toUpperCase())
  //     }
  //   }
  // }, [selectedCountry])
  
  // useEffect(() => {
  //   if(selectedCountry && selectedState){
  //     const allCities = City.getCitiesOfState(selectedCountry as string, selectedState as string).map((c) => ({
  //       label: c.name,
  //       value: c.name,
  //     }));
  //     console.log("All cities ", allCities)
  //     setCities(allCities && allCities.length !== 0 ? allCities : [{label: "No City", value: undefined, disabled: true}]);
  //     if(value.city && typeof value.city == "string"){
  //       const city = allCities.find((allcity) => allcity.value.toLowerCase() == value.city)
  //       if(city){
  //         setSelectedCity(city.value)
  //       }
  //     }
  //   }
  // }, [selectedCountry, selectedState])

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
  
  const loadCountry = () => {
    // if(openCountry){
      
      const allCountries = Country.getAllCountries().map((c) => ({
        label: `${c.name}`,
        value: c.isoCode
      }));
      setCountries(allCountries);
      onChangeText(null, 'state')
      onChangeText(null, 'city')
      // setStates([])
      // setCities([])
    // }
  }
  
  // const loadState = (selectedCount: string) => {
  //   // if (selectedCountry) {
  //     // setStates({
  //     //   value: undefined,
  //     //   label: "Loading...",
  //     //   disabled: true
  //     // })
  //     if(!selectedCount){
  //       setStates([{
  //         label: 'Select Country',
  //         value: undefined,
  //         disabled: true
  //       }])
  //       return false
  //     }
  //     console.log("country ", selectedCount)
  //     const allStates = State.getStatesOfCountry(selectedCount as string).map((s) => ({
  //       label: s.name,
  //       value: s.isoCode,
  //     }));
  //     console.log(allStates)
  //     setStates(allStates && allStates.length !== 0 ? allStates : [{label: 'No State', value: undefined, disabled: true}]);
  //     onChangeText(allStates && allStates.length !== 0 ? null : 'no_state', 'state');
  //     setCities([]);
  //   // }
  // }
  
  // const loadCity = (selectedCount: string, selectedSta: string) => {
    
  //   if(!selectedCount || !selectedSta){
  //     setCities([{
  //       label: 'Select Country and State',
  //       value: undefined,
  //       disabled: true
  //     }])
  //     return
  //   }
  //   console.log("Selected cout ", selectedCount, " selected state ", selectedSta)
  //     const allCities = City.getCitiesOfState(selectedCount as string, selectedSta as string).map((c) => ({
  //       label: c.name,
  //       value: c.name,
  //     }));
  //     console.log("All cities ", allCities)
  //     setCities(allCities && allCities.length !== 0 ? allCities : [{label: "No City", value: undefined, disabled: true}]);
  //     onChangeText(allCities && allCities.length !== 0 ? null : 'no_city', 'city')
  //   // }
  // }
  // console.log("Country error ", error, " values ", value, "readonly", readonly)
  
  return (
    <View style={[styles.container, style]}>
      {/* <Text style={[styles.label, {color: colors.text}]}>Country</Text> */}
      <DropDownPicker
        open={openCountry}
        setOpen={setOpenCountry}
        value={selectedCountry}
        setValue={setSelectedCountry}
        items={countries}
        placeholder="Select country"
        placeholderStyle={{color: colors.textDarker}}
        zIndex={3000}
        zIndexInverse={1000}
        listMode='MODAL'
        searchable
        disabled={readonly}
        searchPlaceholder='Search Country'
        // onOpen={loadCountry}
        onChangeValue={(e) => {
          if(e != value){
            onChangeText(e, "country")
          }
        }}
        ArrowDownIconComponent={() => (
          <CaretDown/>
        )}
        ArrowUpIconComponent={() => {
          <CaretUp/>
        }}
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
        arrowIconContainerStyle={{
          marginRight: 20,
         }}
        style={[{
            backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
            // borderColor: error && error.country ? colors.error : colors.border,
            // shadowColor: theme === 'dark' ? colors.primary : undefined,
            borderWidth: 0,
            // marginBottom: 10
          }, boxShadow, borderRadius]}
      />
      {error  && <Text style={[{color: colors.error}]}>{error}</Text>}

        {/* <> */}
          {/* <Text style={[styles.label, {color: colors.text}]}>State</Text> */}
          {/* <DropDownPicker
            open={openState}
            setOpen={setOpenState}
            value={selectedState}
            setValue={setSelectedState}
            items={states}
            placeholder="Select state"
            zIndex={2000}
            zIndexInverse={2000}
            listMode='MODAL'
            searchable
            disabled={readonly?.state}
            searchPlaceholder='Search State'
            onOpen={() => loadState(selectedCountry as string)}
            onChangeValue={(e) => {
              if(e != value.state){
                onChangeText(e, 'state')
              }
            }}
            style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                // borderColor: error && error.state ? colors.error : colors.border,
                // shadowColor: theme === 'dark' ? colors.primary : undefined,
                // borderWidth: 1.5,
                // marginBottom: 10
              }, boxShadow]}
          />
          {error && error.state && <Text style={[{color: colors.error}]}>{error.state}</Text>}
        </> */}

        {/* <> */}
          {/* <Text style={[styles.label, {color: colors.text}]}>City</Text> */}
          {/* <DropDownPicker
            open={openCity}
            setOpen={setOpenCity}
            value={selectedCity}
            setValue={setSelectedCity}
            items={cities}
            disabled={readonly?.city}
            placeholder="Select city"
            zIndex={1000}
            zIndexInverse={3000}
            listMode='MODAL'
            searchable
            searchPlaceholder='Search City'
            onChangeValue={(e) => {
              if(e != value.city){
                onChangeText(e, 'city')
              }
            }}
            onOpen={() => loadCity(selectedCountry as string, selectedState as string)}
            style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                // borderColor: error && error.city ? colors.error : colors.border,
                // shadowColor: theme === 'dark' ? colors.primary : undefined,
                // borderWidth: 1.5,
                // marginBottom: 10
              }, boxShadow]}
          />
          {error && error.city && <Text style={[{color: colors.error}]}>{error.city}</Text>}
        </> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
    // marginBottom: 20,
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

export default CountryPicker;
