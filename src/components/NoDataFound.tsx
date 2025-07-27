import { Image, Text, View } from "react-native"

const NoDataFound = ({label}: {label?: string}) => {
    return (
        <View>
            <Image source={require('../assets/no_data_found.png')} />
            {label && <Text>{label}</Text>}
        </View>
    )
}

export default NoDataFound