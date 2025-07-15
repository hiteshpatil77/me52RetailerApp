import { useTheme } from "../theme/ThemeProvider"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../constant"
import { useAuth } from "../context/AuthContext"
import { getlistCustomer } from "../services/customer"
import { Card } from "../components/Card"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { SCREENS } from "../navigation/AppNavigator"

type STATUS = "LOADING" | "SUCCESS" | "ERROR" | "NO_DATA"

const ListCustomer = ({route, navigation}: any) => {
    
    const { colors } = useTheme()
    const { users } = useAuth()
    const [listCustomer, setListCustomer] = useState({
        data: [] as Array<any>,
        pageno: 1,
        pagesize: 10,
        sort: 'name',
        sortDirection: -1
    })
    const [status, setStatus] = useState<STATUS>("NO_DATA")
    
    const fetchCustomer = async (mounted: boolean) => {
        if(mounted){
            setStatus("LOADING")
            try {
                const response = await getlistCustomer({id: users.id, pageno: listCustomer.pageno, pagesize: listCustomer.pagesize, sort: listCustomer.sort, sortDirection: listCustomer.sortDirection}, users.token)
                
                const listData = response.data
                console.log("List data is here ", listData)
                if(listData.length === 0){
                    setStatus("NO_DATA")
                    return;
                }
                
                setListCustomer((prev) => ({
                    ...prev, 
                    data: [...listData]
                }))
                setStatus("SUCCESS")
                
            } catch (error) {
                console.log("Error while listing customer ", error)
                setStatus("ERROR")
            }
        }
    }
    
    useEffect(() => {
        let mounted = true
        fetchCustomer(mounted)
        return () => {
            mounted = false
        }
    }, [])
    
    const openDetailPage = (item: any) => {
        console.log("Open detail page ", item)
        navigation.navigate(SCREENS.AddCustomer, {data: item, value: 'update'})
    }
    
    const renderItems = ({item}: any) => {
        return (
            <Card key={item.id} style={styles.card}>
                <View style={[styles.cardContainer]}>
                    <View style={[styles.contentContainer]}>
                        <Image source={{uri: "https://www.pikpng.com/pngl/m/80-805068_my-profile-icon-blank-profile-picture-circle-clipart.png"}} alt={item.name} style={[styles.image]} resizeMode="cover" />
                        <View style={{zIndex: 1000}}>
                            <Text style={[styles.name, {color: colors.text}]}>{item.name}</Text>
                            <Text style={[{color: colors.text}]}>{item.phone_country_code.indexOf("+") != -1 ? item.phone_country_code : `+${item.phone_country_code}`} <Text>{item.phone}</Text></Text>
                        </View>
                        
                    </View>
                    <TouchableOpacity onPress={() => openDetailPage(item)} activeOpacity={0.8}>
                        <Icon name="arrow-top-right" size={36} color={colors.text} />
                    </TouchableOpacity>
                </View>
            </Card>
        )
    }
    
    return (
        <View>
            {status == "LOADING" &&
                (
                    <View style={[styles.loaderContainer]}>
                        <ActivityIndicator size="large" color={colors.primary} /> 
                    </View>
                )
            }
            {
                (status == "ERROR" || status == "NO_DATA") && (
                    <View style={[styles.loaderContainer]}>
                        <Text style={[styles.noData, {color: colors.text}]}>No Data Found</Text>
                    </View>
                )
            }
            {
                (status === "SUCCESS" && (
                    <View>
                        <FlatList
                            data={listCustomer.data}
                            renderItem={renderItems}
                            keyExtractor={(item) => item._id}
                        />
                    </View>
                ))
            }
        </View>
    )
}

const styles = StyleSheet.create({
    loader: {
        alignItems: 'center',
        height: SCREEN_HEIGHT
    },
    loaderContainer: {
        // flex: 1,
        height: SCREEN_HEIGHT - 200,
        width: SCREEN_WIDTH,
        alignItems: 'center',
        justifyContent: 'center'
    },
    noData: {
        fontSize: 18,
        fontWeight: 600
    },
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
    name: {
        fontSize: 18,
        fontWeight: 500,
        paddingBottom: 5,
    },
    cardContainer: {
        flexDirection: 'row',
        justifyContent: "space-between"
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 5,
        marginRight: '5%'
    },
    contentContainer: {
        flexDirection: "row"
    }
})

export default ListCustomer