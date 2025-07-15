import { FlatList, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from "react-native"
import { Input } from "./Input"
import { Dispatch, SetStateAction, useState } from "react"
import PhoneNumber from "./PhoneNumber"
import CountryStateCityPicker from "./CountryStateCityPicker"
import Datepicker from "./Date"
import Dropdown from "./Dropdown"
import Uploader from "./Uploader"
import SignPad from "./SignPad"
import BarcodeInput from "./BarcodeInput"
import Checkbox from "./Checkbox"
import OrderInput from "./OrderInput"
import UploadPicker from "./UploadPicker"
import { SCREEN_WIDTH } from "../constant"
import TimePicker from "./Time"
import { labelStyle } from "../styles/styles"

interface FormsI {
    formFields: Array<Record<string, any>>,
    formState: any,
    setFormState: Dispatch<SetStateAction<any>>,
    errors: any,
    setErrors: Dispatch<SetStateAction<any>>
    colors?: any
}

export default function Forms({formFields, formState, setFormState, errors, setErrors, colors}:FormsI){
    
    // const onChangeText = async (event: InputEvent, field: any, key: string | null = null) => {
    //     // console.log("Event is here ", event, " formFields ", field, " keys ", key)
    //     // if(field.required){
    //     //     if(!event && key !== 'city' && key !== 'state'){
    //     //         setErrors((prev: any) => ({...prev, [key ? key : field.key]: `${key ? key == "state" ? "State" : key == "city" ? "City" : field.label : field.label} is required`}))
    //     //     } 
    //     //     // else if ((key === 'city' && event !== 'no_city') || (key === 'state' && event !== 'no_state') && !event){
    //     //     //     // setErrors((prev: any) => ({...prev, [key ? key : field.key]: `${key ? key == 'state' ? "State" : key == "city" ? "City" : field.label : field.label} is required`}))
    //     //     // } 
    //     //     else {
    //     //         setErrors((prev: any) => ({...prev, [key ? key : field.key]: null}))
    //     //     }
    //     // }    
    //     setFormState((prev: any) => ({...prev, [key ? key : field.key]: event}))
    // }
    
    const onChangeText = (
        event: any,
        field: any,
        id: string,
        key: string | null = null,
      ) => {
        // update errors
        if (field.required && !event && !["city", "state"].includes(key as string)) {
        
          setErrors((prev: any) => ({
            ...prev,
            [key ? key : id]: `${field.label} is required`,
          }));
        } else {
          setErrors((prev: any) => ({
            ...prev,
            [id]: null,
          }));
        }
      
        // update form state
        setFormState((prev: any) => {
          const index = prev.findIndex((item: any) => item.key === id);
          if (index === -1) return prev;
          const updated = [...prev];
          let updatedIndex = updated[index]
        //   console.log("Updated index data ", updatedIndex, " key ", key, " event ", event)
          if(updatedIndex.value && typeof updatedIndex.value === "object"){
            const val = {...updatedIndex.value, [key as string]: event}
            updatedIndex = {
                ...updatedIndex,
                value: val
            }
          } else{
              updatedIndex = {
                ...updatedIndex,
                value: event,
              };
            
          }
        //   console.log("Updated index after op ", {...updatedIndex})
          updated[index] = {...updatedIndex}
          return updated;
        });
      };
    
    const renderForm = ({item, index}: any):any => {
        let formField = item
        switch (formField.type) {
            case "text":
            case "number":
                return <Input key={formField.key} label={formField.label} value={formField.value} onChangeText={(e) => onChangeText(e, formField, formField.key)} placeholder={'Enter ' + formField.label} error={errors[formField.key]} secureTextEntry={false} keyboardType={formField.type} style={styles.container} readonly={formField.readonly} />
        
            case "phonenumber":
                return <PhoneNumber key={formField.key} label={formField.label} onChangeText={(e, key) => onChangeText(e, formField, formField.key, key)} error={errors[formField.key]} value={{countryCode: formField.key === 'phoneNumber' ? formField.value['countryCode'] : formField.value['alternateCountryCode'], phoneNumber: formField.key === 'phoneNumber' ? formField.value['phoneNumber'] : formField.value['alternateNumber']}} placeholder={`Enter ${formField.label}`} name={{countryCode: formField.key === 'phonenumber' ? 'countryCode' : 'alternateCountryCode', phoneNumber: formField.key === 'phoneNumber' ? 'phoneNumber' :'alternateNumber'}} style={styles.container} readonly={formField.readonly} />
                break;
            case "countrySelection":
                return <CountryStateCityPicker key={formField.key} onChangeText={(e, key) => onChangeText(e, formField, formField.key, key)} value={{country: formField.value['country'], state: formField.value['state'], city: formField.value['city']}} error={{country: errors['country'], state: errors['state'], city: errors['city']}} readonly={{country: formField.readonly, state: formField.readonly, city:formField.readonly}} />
                break
            case "dropdown":
                return <Dropdown label={formField.label} options={formField.options ? formField.options: []} multiple={formField.multiple} value={formField.value} key={formField.key} style={styles.container} onChangeText={(e) => onChangeText(e, formField, formField.key)} error={errors[formField.key]} listModal={formField.listModal} search={formField.search} apiDetails={formField.apiDetails} />
                break;
                
            case "date":
                return <Datepicker value={formField.value} error={errors[formField.key]} onChangeText={(e) => onChangeText(e, formField, formField.key)} label={formField.label} key={formField.key} style={styles.container} readonly={formField.readonly} maxDate={formField.maxDate} />
                break;
            case "file":
                return <Uploader label={formField.label} value={formField.value} key={formField.key} onChangeText={(e) => onChangeText(e, formField,formField.key)} readonly={formField.readonly} />
                break;
            case "barcode":
                return <BarcodeInput value={formField.value} label={formField.label} onChangeText={(e) => onChangeText(e, formField,formField.key)} key={formField.key} placeholder={`Enter ${formField.label}`} style={styles.container} name={formField.name} readonly={formField.readonly} error={errors[formField.key]} iconReadonly={formField.iconReadonly} />
            case "checkbox":
                return (<Checkbox key={formField.key} value={formField.value} label={formField.label} onChangeText={(e) => onChangeText(e, formField,formField.key)} readonly={formField.readonly} />)
                break;
            case "signaturePad":
                return <SignPad label={formField.label} value={formField.value} key={formField.key} onChangeText={(e) => onChangeText(e, formField,formField.key)} readonly={formField.readonly} />
                break;
            case "orderInput":
                return <OrderInput label={formField.label} value={formField.value} key={formField.key} onChangeText={(e) => onChangeText(e, formField,formField.key)} features={formField.features}/>
            
            case "uploadPicker":
                if(formField.multiple && formField.no_of_frames){
                    return <View>
                        {formField.label && <Text style={[labelStyle, {color: colors.text}]}>{formField.label}</Text>}
                    <ScrollView key={formField.key} style={{flexDirection: 'row', width: SCREEN_WIDTH}} horizontal={true}>
                      {Array.from({length: formField.no_of_frames}).map((no_of_frame: any, index) => {
                        return (
                                <View style={{margin: 10}} key={`${formField.key}${index}`}>
                                    <UploadPicker width={formField.width} height={formField.height} imageOrVideo={formField.imageOrVideo} />
                                </View>
                            )
                        })
                        }
                        </ScrollView> 
                    </View> 
                }else{
                    return <UploadPicker width={formField.width} label={formField.label} height={formField.height} imageOrVideo={formField.imageOrVideo}/>
                }
               
            case "time":
                return <TimePicker value={formField.value} onChangeText={(e) => onChangeText(e, formField, formField.key)} label={formField.label} />
            default:
                break;
        }
    }
    
    return (
        <View>
            <KeyboardAvoidingView>
                <FlatList
                    data={formFields}
                    renderItem={renderForm}
                    keyExtractor={(item) => item.key}
                    extraData={formFields}
                    ListHeaderComponentStyle={{zIndex: 1000}}
                />
            </KeyboardAvoidingView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        minHeight: 100,
        zIndex: -5
    }
})