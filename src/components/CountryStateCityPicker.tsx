import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import DropDownPicker, { ValueType } from 'react-native-dropdown-picker';
import { Country, State, City } from 'country-state-city';
import { useTheme } from '../theme/ThemeProvider';

interface LocationPickerProps {
    error?: {
      country?: string,
      state?: string,
      city?: string
    },
    onChangeText: (text: any, key: string) => void,
    value: {
        country: ValueType,
        state: ValueType,
        city: ValueType
    },
    name?: {
        country?: string,
        state?: string,
        city?: string
    }
}


const CountryStateCityPicker = ({error, onChangeText, value, name}: LocationPickerProps) => {
  const [countries, setCountries] = useState([] as any);
  const [states, setStates] = useState([] as any);
  const [cities, setCities] = useState([] as any);

  const [selectedCountry, setSelectedCountry] = useState(value.country);
  const [selectedState, setSelectedState] = useState(value.state);
  const [selectedCity, setSelectedCity] = useState(value.city);

  const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  const {colors, theme} = useTheme()

  useEffect(() => {
    if(openCountry){
      const allCountries = Country.getAllCountries().map((c) => ({
        label: `${c.name}`,
        value: c.isoCode
      }));
      setCountries(allCountries);
    }
  }, [openCountry]);

  useEffect(() => {
    if (selectedCountry && openState) {
      const allStates = State.getStatesOfCountry(selectedCountry as string).map((s) => ({
        label: s.name,
        value: s.isoCode,
      }));
      setStates(allStates);
      onChangeText(null, 'state');
      setCities([]);
    }
  }, [selectedCountry, openState]);

  useEffect(() => {
    if (selectedCountry && selectedState && openCity) {
      const allCities = City.getCitiesOfState(selectedCountry as string, selectedState as string).map((c) => ({
        label: c.name,
        value: c.name,
      }));
      setCities(allCities);
      onChangeText(null, 'city')
    }
  }, [selectedState, openCity]);
  console.log("error is here ", error)

  return (
    <View style={styles.container}>
      <Text style={[styles.label, {color: colors.text}]}>Country</Text>
      <DropDownPicker
        open={openCountry}
        setOpen={setOpenCountry}
        value={selectedCountry}
        setValue={setSelectedCountry}
        items={countries}
        placeholder="Select country"
        zIndex={3000}
        zIndexInverse={1000}
        listMode='MODAL'
        onChangeValue={(e) => onChangeText(e, 'country')}
        style={[{
            backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
            borderColor: error && error.country ? colors.error : colors.border,
            shadowColor: theme === 'dark' ? colors.primary : undefined,
            borderWidth: 1.5,
            marginBottom: 10
          }]}
      />
      {error && error.country && <Text style={[{color: colors.error}]}>{error.country}</Text>}

        <>
          <Text style={[styles.label, {color: colors.text}]}>State</Text>
          <DropDownPicker
            open={openState}
            setOpen={setOpenState}
            value={selectedState}
            setValue={setSelectedState}
            items={states}
            placeholder="Select state"
            zIndex={2000}
            zIndexInverse={2000}
            listMode='MODAL'
            onChangeValue={(e) => onChangeText(e, 'state')}
            style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                borderColor: error && error.state ? colors.error : colors.border,
                shadowColor: theme === 'dark' ? colors.primary : undefined,
                borderWidth: 1.5,
                marginBottom: 10
              }]}
          />
          {error && error.state && <Text style={[{color: colors.error}]}>{error.state}</Text>}
        </>

        <>
          <Text style={[styles.label, {color: colors.text}]}>City</Text>
          <DropDownPicker
            open={openCity}
            setOpen={setOpenCity}
            value={selectedCity}
            setValue={setSelectedCity}
            items={cities}
            placeholder="Select city"
            zIndex={1000}
            zIndexInverse={3000}
            listMode='MODAL'
            onChangeValue={(e) => onChangeText(e, 'city')}
            style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                borderColor: error && error.city ? colors.error : colors.border,
                shadowColor: theme === 'dark' ? colors.primary : undefined,
                borderWidth: 1.5,
                marginBottom: 10
              }]}
          />
          {error && error.city && <Text style={[{color: colors.error}]}>{error.city}</Text>}
        </>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
    minHeight: 100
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

export default CountryStateCityPicker;
