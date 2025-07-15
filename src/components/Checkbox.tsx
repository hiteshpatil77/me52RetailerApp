import { useTheme } from "../theme/ThemeProvider"
import { StyleSheet, TouchableOpacity, View } from "react-native"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { Text } from "./Text"

interface CheckboxProps {
    value: boolean,
    label?: string,
    onChangeText: (value: boolean) => void,
    readonly?: boolean
}

const Checkbox = ({value, label, onChangeText, readonly}: CheckboxProps) => {
    
    const { colors, theme} = useTheme()
    
    return (
        <View style={styles.termsRow}>
            <TouchableOpacity onPress={() => onChangeText(!value)} style={styles.checkbox} activeOpacity={0.8} disabled={readonly}>
                <Icon name={ value ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={colors.primary} />
            </TouchableOpacity>
            <Text variant="body" style={{ marginLeft: 8 }}>{label}</Text>
        </View> 
    )
}

const styles = StyleSheet.create({
    termsRow: {
        flexDirection: 'row',
        marginTop: '2%'
    },
    checkbox: {
        // padding: 4,
    },
})

export default Checkbox