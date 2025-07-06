import DropDownPicker, { ItemType, ValueType } from "react-native-dropdown-picker"
import { useTheme } from "../theme/ThemeProvider"
import { StyleSheet, Text, View, ViewStyle } from "react-native"
import { useState } from "react"

interface DropdownProps {
    label?: string,
    error?: string,
    onChangeText?: (value: number) => void,
    value: ValueType | ValueType[] | null,
    options: ItemType<ValueType>[],
    multiple: true,
    style?: ViewStyle
}

const Dropdown = ({label, error, onChangeText, value, options, multiple, style}: DropdownProps) => {
    const [open, setOpen] = useState(false)
    const [selectedValue, setSelectedValue] = useState(value)
    const {colors, theme } = useTheme()
    
    return (
        <View style={[style, styles.container]}>
            {label && <Text style={[styles.label, {color: colors.text}]}>{label}</Text>}
            <DropDownPicker
               items={options} 
               value={selectedValue as any}
               placeholder={`Select ${label}`}
               open={open}
               setOpen={setOpen}
               setValue={setSelectedValue}
               zIndex={3000}
               zIndexInverse={1000}
               multiple={multiple}
               style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                borderColor: error ? colors.error : colors.border,
                shadowColor: theme === 'dark' ? colors.primary : undefined,
                borderWidth: 1.5,
                marginBottom: 10
              }]}
            />
            {error && <Text style={[{color: colors.error}]}>{error}</Text>}
        </View>
    )
}

const styles = StyleSheet.create({
    label: {
        marginBottom: 6,
        fontWeight: '600',
        fontSize: 15,
      },
      container: {
        zIndex: 3000
      }
})

export default Dropdown