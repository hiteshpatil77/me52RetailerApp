import { SCREEN_WIDTH } from "../constant"
import { useTheme } from "../theme/ThemeProvider"
import { Image, Text, View } from "react-native"
import LogoFooter from "../assets/logo_footer.svg"
import { scaleSM, verticalScaleSM } from "../utility/helpers"

const Footer = () => {
    const { colors } = useTheme()

    return (
        <View style={{ width: SCREEN_WIDTH, justifyContent: 'space-evenly', height: verticalScaleSM(100), alignItems: 'flex-end', flexDirection: 'row' }}>
            {/* <Image source={require("../assets/footer_image.png")} width={48} height={26} style={{}}/>  */}
            <Text style={{ color: colors.text, fontWeight: 600, height: verticalScaleSM(40), marginLeft: scaleSM(10) }}>Power By : </Text>
            <View style={{ position: 'absolute', width: scaleSM(20), top: '55%', right: '52%' }}>
                <LogoFooter />
            </View>
            <Text style={{ color: colors.text, fontWeight: 600, height: verticalScaleSM(40), marginRight: scaleSM(25) }}>Company</Text>
        </View>
    )
}

export default Footer