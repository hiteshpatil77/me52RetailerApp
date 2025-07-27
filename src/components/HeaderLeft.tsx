import { TouchableOpacity } from "react-native"
import NavigationBack from "../assets/navigation_back.svg";

const HeaderLeft = ({navigation}: any) => {
    return (
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.8} style={{marginRight: 20}}>
          <NavigationBack/>
        </TouchableOpacity>
    )
}

export default HeaderLeft