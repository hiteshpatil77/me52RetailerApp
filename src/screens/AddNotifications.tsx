import { View } from "react-native"
import { normalCard, root } from "../styles/styles"
import Forms from "../components/Forms"
import { useState } from "react"
import { Card } from "../components/Card"
import { useTheme } from "../theme/ThemeProvider"
import { Button } from "../components/Button"

const AddNotification = ({route, navigation}: any) => {
    
    const addNotificationFormTitleDescription = [
        {
            "label": "Title",
            "name": "title",
            "key": "title",
            "type": "text",
            "value": ""
        },
        {
            "label": "Description",
            "name": "descriptions",
            "key": "descriptions",
            "type": "text",
            "value": ""
        },
        {
            "label": "Images",
            "name": "images",
            "key": "images",
            "type": "uploadPicker",
            "value": "",
            "width": 100,
            "height": 100,
            "multiple": true,
            "no_of_frames": 10,
            "imageOrVideo": "image"
        },
        {
            "label": "Date",
            "name": "date",
            "key": "date",
            "type": "date",
            "value": Math.floor(Date.now() / 1000),
            "maxDate": Math.floor(Date.now() / 1000) + (86400 * 30)
        },
        {
            "label": "Time",
            "name": "time",
            "key": "time",
            "type": "time",
            "value": Math.floor(Date.now() / 1000)
        }
    ]
    const [notification, setNotification] = useState(
        addNotificationFormTitleDescription
    )
    
    const [errors, setErrors] = useState({})
    const { colors } = useTheme()
    
    const handleSubmit = () => {
        console.log("Submit notification ", notification)
    }
    
    return (
        <View style={[root]}>
            <View style={[root]}>
                <Card style={normalCard}>
                    <Forms formFields={notification} formState={notification} setFormState={setNotification} errors={errors} setErrors={setErrors} colors={colors} />
                </Card>
            </View>
            {/* <View> */}
                <Button variant="primary" title="Submit" onPress={() => handleSubmit()}/>
            {/* </View> */}
        </View>
    )
}

export default AddNotification