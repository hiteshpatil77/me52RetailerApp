import { StyleSheet, View } from "react-native"
import { Input } from "./Input"
import { useState } from "react"

export default function Forms({formFields, formState, setFormState, errors, setErrors}:any){
    
    // const [errors, setErrors] = useState({} as any)
    
    const onChangeText = (event: InputEvent, field: any) => {
        if(field.required){
            if(!event){
                setErrors((prev: any) => ({...prev, [field.key]: `${field.label} is required`}))
            }else {
                setErrors((prev: any) => ({...prev, [field.key]: null}))
            }
        }
        setFormState((prev: any) => ({...prev, [field.key]: event}))
    }
    
    return (
        <View style={[{height: '70%'}]}>
            {
                formFields.map((formField: any) => {
                    return (<Input key={formField.key} label={formField.label} value={formState[formField.key]} onChangeText={(e) => onChangeText(e, formField)} placeholder={'Enter ' + formField.label} error={errors[formField.key]} secureTextEntry={false} keyboardType={formField.keyboardType} style={styles.container} />)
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