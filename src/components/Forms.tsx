import { StyleSheet, View } from "react-native"
import { Input } from "./Input"
import { useState } from "react"
import PhoneNumber from "./PhoneNumber"
import CountryStateCityPicker from "./CountryStateCityPicker"
import Datepicker from "./Date"
import Dropdown from "./Dropdown"
import Uploader from "./Uploader"
import SignPad from "./SignPad"
import BarCodeScanner from "./Barcode"
import BarcodeInput from "./BarcodeInput"
import Checkbox from "./Checkbox"

export default function Forms({formFields, formState, setFormState, errors, setErrors}:any){
    
    const onChangeText = async (event: InputEvent, field: any, key: string | null = null) => {
        console.log("Event is here ", event, " formFields ", field)
        if(field.required){
            if(!event){
                setErrors((prev: any) => ({...prev, [field.key]: `${field.label} is required`}))
            }else {
                setErrors((prev: any) => ({...prev, [field.key]: null}))
            }
        }
        setFormState((prev: any) => ({...prev, [key ? key : field.key]: event}))
    }
    
    return (
        <View style={[{height: '70%'}]}>
            {
                formFields.map((formField: any) => {
                    
                    switch (formField.type) {
                        case "text":
                        case "number":
                            return <Input key={formField.key} label={formField.label} value={formState[formField.key]} onChangeText={(e) => onChangeText(e, formField)} placeholder={'Enter ' + formField.label} error={errors[formField.key]} secureTextEntry={false} keyboardType={formField.type} style={styles.container} />
                    
                        case "phonenumber":
                            return <PhoneNumber key={formField.key} label={formField.label} onChangeText={(e, key) => onChangeText(e, formField, key)} error={errors[formField.key]} value={{countryCode: formField.key === 'phonenumber' ? formState['countryCode'] : formState['alternateCountryCode'], phoneNumber: formField.key === 'phonenumber' ? formState['phoneNumber'] : formState['alternateNumber']}} placeholder={`Enter ${formField.label}`} name={{countryCode: formField.key === 'phonenumber' ? 'countryCode' : 'alternateCountryCode', phoneNumber: formField.key === 'phonenumber' ? 'phoneNumber' :'alternateNumber'}} style={styles.container} />
                            break;
                        case "countrySelection":
                            return <CountryStateCityPicker key={formField.key} onChangeText={(e, key) => onChangeText(e, formField, key)} value={{country: formState['country'], state: formState['state'], city: formState['city']}} error={{country: errors['country'], state: errors['state'], city: errors['city']}} />
                            break
                        case "dropdown":
                            return <Dropdown label={formField.label} options={formField.options ? formField.options: []} multiple={formField.multiple} value={formState[formField.key]} key={formField.key} style={styles.container} onChangeText={(e) => onChangeText(e, formField)} error={errors[formField.key]} listModal={formField.listModal} search={formField.search} apiDetails={formField.apiDetails} />
                            break;
                            
                        case "date":
                            return <Datepicker value={formState[formField.key]} error={errors[formField.key]} onChangeText={(e) => onChangeText(e, formField)} label={formField.label} key={formField.key} style={styles.container} />
                            break;
                        case "file":
                            return <Uploader label={formField.label} value={formState[formField.key]} key={formField.key} onChangeText={(e) => onChangeText(e, formField)} />
                            break;
                        case "barcode":
                            return <BarcodeInput value={formState[formField.key]} label={formField.label} onChangeText={(e) => onChangeText(e, formField)} key={formField.key} placeholder={`Enter ${formField.label}`} style={styles.container} name={formField.name} readonly={formField.readonly} error={errors[formField.key]} />
                        case "checkbox":
                            return (<Checkbox key={formField.key} value={formState[formField.key]} label={formField.label} onChangeText={(e) => onChangeText(e, formField)} />)
                            break;
                        case "signaturePad":
                            return <SignPad label={formField.label} value={formState[formField.key]} key={formField.key} onChangeText={(e) => onChangeText(e, formField)} />
                            break;
                        default:
                            break;
                    }
                })
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        minHeight: 100,
    }
})