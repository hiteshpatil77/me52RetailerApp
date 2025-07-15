import Icon  from "react-native-vector-icons/MaterialCommunityIcons"
import { Input } from "./Input"
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { Card } from "./Card"
import { useState } from "react"
import { useTheme } from "../theme/ThemeProvider"

interface OrderInputI {
    label?: string,
    value: string,
    onChangeText: (value: string) => void
    features?: Array<Record<string,any>>
}

const OrderInput = ({label, value, onChangeText, features}: OrderInputI) => {
    
    const [showFeature, setShowFeature] = useState(false)
    const { colors } = useTheme()
    // features = [{label: 'SIM Tracking', active: true}, {label: 'Marketing Notification', active: false}]
    
    return (
        <Card style={styles.card}>
            <View>
                <TouchableOpacity onPress={() => setShowFeature(!showFeature)} activeOpacity={1} style={[styles.header]}>
                    <Text style={[{color: colors.text}, styles.label]}>
                        {label}
                    </Text>
                    <Image source={ showFeature ? require('../assets/caret-up.png') : require('../assets/caret-down.png')} style={[styles.headerIcon]} />
                </TouchableOpacity>
                <Input value={value} onChangeText={(e) => onChangeText(e)} placeholder={`Enter ${label}`} keyboardType="numeric" />
                { showFeature && <View style={[styles.featureContainer]}>
                    {
                        features?.map((feature) => {
                            return (
                                <View style={[styles.featureHeader]} key={feature.label}>
                                    <Icon name={feature.active ? "checkbox-marked" : "close"} size={30} color={feature.active ? colors.primary : colors.text} /> 
                                    <Text key={feature.label} style={[{color: colors.text}, styles.featureText]}>
                                        {feature.label}
                                    </Text>
                                    
                                </View>
                            )
                        })
                    }
                </View> }
            </View>
        </Card>
    )
}

const styles = StyleSheet.create({
    card: {
        marginTop: 5,
        marginBottom: 5,
        marginLeft: 5,
        marginRight: 5,
        shadowOffset: {width: 0, height: 0},
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0, 
    },
    header: {
        flexDirection: "row",
        width: '100%',
        justifyContent: "space-between"
    },
    label: {
        fontSize: 16,
        fontWeight: 500,
        marginBottom: 5
    },
    featureHeader: {
        flexDirection: "row",
    },
    featureText: {
        fontSize: 14,
        paddingLeft: 10,
        marginTop: 5
    },
    featureContainer: {
        marginTop: 10
    },
    headerIcon: {
        marginTop: 10,
        marginRight: 10
    }
})

export default OrderInput