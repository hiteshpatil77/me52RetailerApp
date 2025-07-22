import { useTheme } from "../theme/ThemeProvider"
import { DimensionValue, Image, StyleSheet, TextInput, View, ViewStyle } from "react-native"
import { Input } from "./Input"
import { width } from "../styles/styles"
import { scaleSM } from "../utility/helpers"

interface SearchInputProps {
    style?: ViewStyle,
    leftIcon?: boolean,
    placeholder?: string,
    widthP?: DimensionValue,
    onSearchInput: (value: string) => void,
    value: string
}

const SearchInput = ({style, leftIcon, placeholder, widthP, onSearchInput, value}: SearchInputProps) => {
    
    const {theme, colors} = useTheme()
    const error = ""
    if(widthP != undefined){
        
    }
    const inputStyle = {
        ...width
    }
    
    return (
        <View style={[styles.searchContainer, width, style, {width: widthP}]}>
            {leftIcon && <Image source={require("../assets/Search.png")} style={[styles.searchLeftIcon]}  />}
            <Input value={value} onChangeText={(e) => onSearchInput(e)} placeholder={placeholder} style={inputStyle} searchPadding={leftIcon} />
            {!leftIcon && <Image source={require("../assets/Search.png")} style={[styles.searchIcon]}  />}
        </View>
    )
}

const styles = StyleSheet.create({
    searchContainer: {
        flexDirection: 'row',
        marginHorizontal: scaleSM(10)
    },
    searchIcon: {
        position: 'absolute',
        top: '25%',
        right: '5%'
    },
    searchLeftIcon: {
        zIndex: 1000,
        position: 'absolute',
        top: '25%',
        left: '5%'
    }
})

export default SearchInput