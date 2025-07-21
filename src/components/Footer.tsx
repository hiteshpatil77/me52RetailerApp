import { SCREEN_WIDTH } from "../constant"
import { useTheme } from "../theme/ThemeProvider"
import { Image, Text, View } from "react-native"

const Footer = () => {
    const { colors } = useTheme()
    
    return (
        <View style={{width: SCREEN_WIDTH, justifyContent: 'center', marginLeft: "25%"}}>
            <Image source={require("../assets/footer_image.png")} width={48} height={26} style={{}}/> 
        </View>
    )
}

export default Footer