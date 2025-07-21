import { useTheme } from "../theme/ThemeProvider"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from "react-native"
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../constant"
import { useAuth } from "../context/AuthContext"
import { Card } from "../components/Card"
import { getlistOrder } from "../services/orders"
import NoDataFound from "../components/NoDataFound"
import Loader from "../components/Loader"

type STATUS = "LOADING" | "SUCCESS" | "ERROR" | "NO_DATA"

const ListOrder = ({route, navigation}: any) => {
    
    const { colors } = useTheme()
    const { users } = useAuth()
    const [listOrder, setListOrder] = useState({
        data: [] as Array<any>,
        pageno: 1,
        pagesize: 10,
        sort: 'name',
        sortDirection: -1
    })
    const [status, setStatus] = useState<STATUS>("NO_DATA")
    
    const fetchOrder = async (mounted: boolean) => {
        if(mounted){
            setStatus("LOADING")
            try {
                const response = await getlistOrder({id: users.id, pageno: listOrder.pageno, pagesize: listOrder.pagesize, sort: listOrder.sort, sortDirection: listOrder.sortDirection}, users.token)
                
                const listData = response.data
                console.log("List data is here ", listData)
                if(listData.length === 0){
                    setStatus("NO_DATA")
                    return;
                }
                
                setListOrder((prev) => ({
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
        fetchOrder(mounted)
        return () => {
            mounted = false
        }
    }, [])
    
    const handleLoadMore = () => {
        if(status !== "LOADING"){
            setListOrder((prev) => ({...prev, pageno: prev.pageno + 1}))
            fetchOrder(true)
        }
    }
    
    const renderFooter = () => {
        if(status === "LOADING"){
            return <Loader/>
        }
        return null
    }
    
    const renderItems = ({item}: any) => {
        return (
            <Card key={item.id} style={styles.card}>
                <View style={[styles.cardContainer]}>
                    <Image source={{uri: "https://www.pikpng.com/pngl/m/80-805068_my-profile-icon-blank-profile-picture-circle-clipart.png"}} alt={item.name} style={[styles.image]} resizeMode="cover" />
                    <View>
                        <Text style={[styles.name, {color: colors.text}]}>{item.name}</Text>
                        <Text style={[{color: colors.text}]}>+{item.phone_country_code} <Text>{item.phone}</Text></Text>
                    </View>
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
                        {/* <Text style={[styles.noData, {color: colors.text}]}>No Data Found</Text> */}
                        <NoDataFound/>
                    </View>
                )
            }
            {
                (status === "SUCCESS" && (
                    <View>
                        <FlatList
                            data={listOrder.data}
                            renderItem={renderItems}
                            keyExtractor={(item) => item._id}
                            onEndReachedThreshold={0.8}
                            onEndReached={handleLoadMore}
                            ListFooterComponent={renderFooter}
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
        paddingBottom: 5
    },
    cardContainer: {
        flexDirection: 'row',
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 5,
        marginRight: '5%'
    }
})

export default ListOrder