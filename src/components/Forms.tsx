import { FlatList, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from "react-native"
import { Input } from "./Input"
import { Dispatch, SetStateAction, useState } from "react"
import PhoneNumber from "./PhoneNumber"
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
import CountryPicker from "./CountryPicker"
import StatePicker from "./StatePicker"
import CityPicker from "./CityPicker"
import { isValidIMEI, scaleSM } from "../utility/helpers"
import parsePhoneNumberFromString from "libphonenumber-js"

interface FormsI {
    formFields: Array<Record<string, any>>,
    formState: any,
    setFormState: Dispatch<SetStateAction<any>>,
    errors: any,
    setErrors: Dispatch<SetStateAction<any>>
    colors?: any
}

export default function Forms({ formFields, formState, setFormState, errors, setErrors, colors }: FormsI) {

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
        parentKey?: string,
    ) => {
        // console.log("Form state event onChange ", event, " form field ", field)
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

        if (["phoneNumber", "alternateNumber"].includes(field.key)) {
            const parseNumber = parsePhoneNumberFromString(event, field.key === "phoneNumber" ? field.value.countryCode : field.value.alternateCountryCode)
            if (parseNumber && !parseNumber.isValid()) {
                setErrors((prev: any) => ({ ...prev, [field.key]: `${field.label} is not valid` }))
            } else {
                setErrors((prev: any) => ({ ...prev, [field.key]: null }))
            }


        }

        if (field.key === "pincode") {
            const pincodeValue = event
            if (pincodeValue.length !== 6) {
                setErrors((prev: any) => ({ ...prev, "pincode": `${field.label} should of 6 digits` }))
            } else {
                setErrors((prev: any) => ({ ...prev, "pincode": null }))
            }
        }

        // if(["imei1", "imei2"].includes(field.key)){
        //     if(!isValidIMEI(event)){
        //         setErrors((prev: any) => ({...prev, [field.key]: `${field.label} is not valid`}))
        //     }else{
        //         setErrors((prev: any) => ({...prev, [field.key]: null}))
        //     }
        // }

        // update form state
        setFormState((prev: any) => {
            const index = prev.findIndex((item: any) => item.key === id);
            if (index === -1) {
                const parentIndex = prev.findIndex((compA: any) => compA.key === parentKey)

                if (parentIndex !== -1) {
                    const clonePrev = [...prev]
                    const parentData = clonePrev[parentIndex]
                    if (parentData.component) {
                        const childIndex = parentData.component.findIndex((compC: any) => compC.key === id)

                        if (childIndex !== -1) {
                            const childData = [...parentData.component]
                            let childDataIndex = childData[childIndex]

                            childDataIndex = {
                                ...childDataIndex,
                                value: event
                            }

                            childData[childIndex] = { ...childDataIndex }

                            parentData.component = [...childData]
                        }
                    }
                    clonePrev[parentIndex] = { ...parentData }
                    return clonePrev

                }
                // console.log("Prev value when index -1 ", prev)
                return prev;
            }
            const updated = [...prev];
            let updatedIndex = updated[index]
            //   console.log("Updated index data ", updatedIndex, " key ", key, " event ", event)
            if (updatedIndex.value && typeof updatedIndex.value === "object" && !Array.isArray(updatedIndex.value)) {
                const val = { ...updatedIndex.value, [key as string]: event }
                updatedIndex = {
                    ...updatedIndex,
                    value: val
                }
            } else if (updatedIndex.value && field.no_of_frames && Array.isArray(updatedIndex.value)) {
                // console.log("Updating value of images")
                updatedIndex = {
                    ...updatedIndex,
                    value: [...updatedIndex.value, event]
                }
            }
            else {
                updatedIndex = {
                    ...updatedIndex,
                    value: event,
                };

            }
            //   console.log("Updated index after op ", {...updatedIndex})
            updated[index] = { ...updatedIndex }
            return updated;
        });
    };

    const renderForm = ({ item, index }: any): any => {
        let formField = item
        // console.log("Form field in renderForm ", formField)
        switch (formField.type) {
            case "text":
            case "number":
                return <Input
                    key={formField.key}
                    value={formField.value}
                    onChangeText={(e) => onChangeText(e, formField, formField.key)}
                    placeholder={formField.label} error={errors[formField.key]}
                    secureTextEntry={false}
                    keyboardType={formField.type}
                    style={styles.container}
                    readonly={formField.readonly}
                    icon={formField.showIcon}
                    formData={formFields}
                />

            case "phonenumber":
                return <PhoneNumber key={formField.key} onChangeText={(e, key) => onChangeText(e, formField, formField.key, key)} error={errors[formField.key]} value={{ countryCode: formField.key === 'phoneNumber' ? formField.value['countryCode'] : formField.value['alternateCountryCode'], phoneNumber: formField.key === 'phoneNumber' ? formField.value['phoneNumber'] : formField.value['alternateNumber'] }} placeholder={formField.label} name={{ countryCode: formField.key === 'phonenumber' ? 'countryCode' : 'alternateCountryCode', phoneNumber: formField.key === 'phoneNumber' ? 'phoneNumber' : 'alternateNumber' }} style={{ marginHorizontal: 10 }} readonly={formField.readonly} />
                break;
            case "countrySelection":
                return <CountryPicker key={formField.key} onChangeText={(e, key) => onChangeText(e, formField, formField.key, key)} value={formField.value} error={errors[formField.key]} readonly={formField.readonly} style={styles.container} />
                break

            case "stateSelection":
                return <StatePicker key={formField.key} onChangeText={(e, key) => onChangeText(e, formField, formField.key, key)} value={formField.value} error={errors[formField.key]} readonly={formField.readonly} parentValue={formFields.find((ff) => ff.key === "country")?.value} style={styles.container} />
                break

            case "citySelection":
                return <CityPicker key={formField.key} onChangeText={(e, key) => onChangeText(e, formField, formField.key, key)} value={formField.value} error={errors[formField.key]} readonly={formField.readonly} parentValue={{ country: formFields.find((ff) => ff.key === "country")?.value, state: formFields.find((ff) => ff.key === "state")?.value }} style={styles.container} />
                break

            case "dropdown":
                return <Dropdown options={formField.options ? formField.options : []} multiple={formField.multiple} value={formField.value} key={formField.key} style={styles.container} onChangeText={(e) => onChangeText(e, formField, formField.key)} error={errors[formField.key]} listModal={formField.listModal} search={formField.search} apiDetails={formField.apiDetails} placeholder={formField.label} readonly={formField.readonly} />
                break;

            case "date":
                return <Datepicker value={formField.value} error={errors[formField.key]} onChangeText={(e) => onChangeText(e, formField, formField.key)} key={formField.key} style={styles.container} readonly={formField.readonly} maxDate={formField.maxDate} placeholder={formField.placeholder} />
                break;

            case "file":
                return <Uploader value={formField.value} key={formField.key} onChangeText={(e) => onChangeText(e, formField, formField.key)} readonly={formField.readonly} />
                break;
            case "barcode":
                return <BarcodeInput value={formField.value} onChangeText={(e) => onChangeText(e, formField, formField.key)} key={formField.key} placeholder={formField.label} style={styles.container} name={formField.name} readonly={formField.readonly} error={errors[formField.key]} iconReadonly={formField.iconReadonly} />
            case "checkbox":
                return (
                    <View style={{ marginHorizontal: scaleSM(10) }}>
                        <Checkbox key={formField.key} value={formField.value} label={formField.label} onChangeText={(e) => onChangeText(e, formField, formField.key)} readonly={formField.readonly} terms={formField.terms} border={formField.border} />

                    </View>)
                break;
            case "signaturePad":
                return <SignPad value={formField.value} key={formField.key} onChangeText={(e) => onChangeText(e, formField, formField.key)} readonly={formField.readonly} label={formField.label} />
                break;
            case "orderInput":
                return <OrderInput
                    readonly={formField.readonly}
                    label={formField.label}
                    value={formField.value}
                    key={formField.key}
                    onChangeText={(e) => onChangeText(e, formField, formField.key)}
                    features={formField.features}
                    index={index}
                />

            case "uploadPicker":
                if (formField.multiple && formField.no_of_frames) {
                    return <View>
                        {formField.label && <Text style={[labelStyle, { color: colors.text }]}>{formField.label}</Text>}
                        <ScrollView key={formField.key} style={{ flexDirection: 'row', width: SCREEN_WIDTH }} horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: '15%' }}>
                            {Array.from({ length: formField.no_of_frames }).map((no_of_frame: any, index) => {
                                return (
                                    <View style={{ margin: 10 }} key={`${formField.key}${index}`}>
                                        <UploadPicker width={formField.width} height={formField.height} imageOrVideo={formField.imageOrVideo} value={formField.value[index]} onChangeText={(e) => onChangeText(e, formField, formField.key)} readonly={formField.readonly} />
                                    </View>
                                )
                            })
                            }
                        </ScrollView>
                    </View>
                } else {
                    return <UploadPicker width={formField.width} label={formField.label} height={formField.height} imageOrVideo={formField.imageOrVideo} value={formField.value} onChangeText={(e) => onChangeText(e, formField, formField.key)} readonly={formField.readonly} />
                }

            case "time":
                return <TimePicker value={formField.value} onChangeText={(e) => onChangeText(e, formField, formField.key)} label={formField.label} />

            case "twoColumn":
                if (formField.component) {
                    const length = formField.component.length
                    return <View style={[styles.twoColumn, { marginHorizontal: scaleSM(10), marginBottom: scaleSM(20) }]}>
                        {
                            formField.component.map((comp: any) => {
                                // console.log("Find nested component ", formField.component.find((ff: any) => ff.key === "state"))
                                switch (comp.type) {
                                    case "countrySelection":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <CountryPicker key={comp.key} onChangeText={(e, key) => onChangeText(e, comp, comp.key, key, formField.key)} value={comp.value} error={errors[comp.key]} readonly={comp.readonly} />
                                        </View>

                                    case "stateSelection":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <StatePicker key={comp.key} onChangeText={(e, key) => onChangeText(e, comp, comp.key, key, formField.key)} value={comp.value} error={errors[comp.key]} readonly={comp.readonly} parentValue={formFields.find((ff) => ff.key === "country")?.value} />

                                        </View>
                                        break;
                                    case "citySelection":
                                        return <View key={comp.key} style={[length === 2 ? styles.width48 : styles.width25]}>
                                            <CityPicker key={comp.key} onChangeText={(e, key) => onChangeText(e, comp, comp.key, key, formField.key)} value={comp.value} error={errors[comp.key]} readonly={comp.readonly} parentValue={{ country: formFields.find((ff) => ff.key === "country")?.value, state: formField.component.find((ff: any) => ff.key === "state")?.value }} />
                                        </View>
                                    case "text":
                                    case "number":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <Input key={comp.key} value={comp.value} onChangeText={(e) => onChangeText(e, comp, comp.key, null, formField.key)} placeholder={comp.label} error={errors[comp.key]} secureTextEntry={false} keyboardType={comp.type} readonly={comp.readonly} />
                                        </View>
                                    case "dropdown":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <Dropdown options={comp.options ? comp.options : []} multiple={comp.multiple} value={comp.value} key={comp.key} onChangeText={(e) => onChangeText(e, comp, comp.key, null, formField.key)} error={errors[comp.key]} listModal={comp.listModal} search={comp.search} apiDetails={comp.apiDetails} placeholder={comp.label} readonly={comp.readonly} />

                                        </View>
                                        break;

                                    case "date":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <Datepicker value={comp.value} error={errors[comp.key]} onChangeText={(e) => onChangeText(e, comp, comp.key, null, formField.key)} key={comp.key} readonly={comp.readonly} maxDate={comp.maxDate} placeholder={comp.label} />

                                        </View>
                                    case "file":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <UploadPicker width={comp.width} height={comp.height} imageOrVideo={"image"} label={comp.label} key={comp.key} value={comp.value} onChangeText={(e) => onChangeText(e, comp, comp.key, null, formField.key)} readonly={comp.readonly} />
                                        </View>

                                    case "time":
                                        return <View style={[length === 2 ? styles.width48 : styles.width25]} key={comp.key}>
                                            <TimePicker value={comp.value} onChangeText={(e) => onChangeText(e, comp, comp.key, null, formField.key)} placeholder={comp.label} error={errors[comp.key]} />
                                        </View>
                                    default:
                                        break;
                                }
                            })
                        }

                    </View>
                }
            default:
                break;
        }
    }

    return (
        <View style={{ flex: 1 }}>
            <KeyboardAvoidingView>
                <FlatList
                    data={formFields}
                    renderItem={renderForm}
                    keyExtractor={(item) => item.key}
                    extraData={formFields}
                    ListHeaderComponentStyle={{ zIndex: 1000 }}
                />
            </KeyboardAvoidingView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        zIndex: -5,
        marginHorizontal: scaleSM(10)
    },
    twoColumn: {
        flexDirection: 'row',
        gap: 14
    },
    width48: {
        width: "47%"
    },
    width25: {
        width: "31%"
    }
})