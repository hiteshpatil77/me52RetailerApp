import { AxiosResponse } from "axios"
import { getCountries, getCountryCallingCode } from "libphonenumber-js"
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Platform, Alert, Permission } from 'react-native';

export const responseWrapper = (response: AxiosResponse<any, any>, name: string) => {
    if( response && response.data && response.data.success){
        return response.data
    }else{
        throw { name: name, message: response.data}
    }
}

export const getCountryCodeFromCallCode = (callingCode: string) => {
    const allCountries = getCountries()
    for(let country of allCountries){
        const code = getCountryCallingCode(country)
        if(code == callingCode){
            return country
        }
    }
    return null
}

const checkPermission = async (permission: any) => {
  const result = await check(permission);
  if (result === RESULTS.GRANTED) return true;
  if (result === RESULTS.DENIED || result === RESULTS.LIMITED) {
    return (await request(permission)) === RESULTS.GRANTED;
  }
  return false;
};

export const requestCamera = async () => {
  const cameraPermission = Platform.select({
    ios: PERMISSIONS.IOS.CAMERA,
    android: PERMISSIONS.ANDROID.CAMERA
  });

  const cameraGranted = await checkPermission(cameraPermission);

  return cameraGranted;
};

