import { SCREEN_HEIGHT } from "../constant"
import { Button } from "../components/Button"
import Forms from "../components/Forms"
import { useCallback, useEffect, useState } from "react"
import { Alert, FlatList, ScrollView, StyleSheet, View } from "react-native"
import { useAuth } from "../context/AuthContext"
import { addOrders, getKeyTypes } from "../services/orders"
import Loader from "../components/Loader"
import { SCREENS } from "../navigation/AppNavigator"
import Overlay from "../components/Overlat"
import Footer from "../components/Footer"
import { scaleSM } from "../utility/helpers"
import HeaderLeft from "../components/HeaderLeft"

interface OrderForm {
    name: string,
    label: string,
    key: string,
    type: "orderInput",
    required: boolean,
    features: Array<Record<string, any>>,
    value: any
}

const AddOrder = ({ route, navigation }: any) => {

    // const [orders, setOrders] = useState<Record<string, any>>({
    //     goldenKey: '',
    //     superKey: ''
    // })
    const [orderData, setOrderData] = useState({
        pageno: 1,
        pagesize: 10,
        sort: 'name',
        sortdirection: -1
    })
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState<"LOADING" | "SUCCESS" | "ERROR" | "SUBMIT">("SUCCESS")
    const [orderForm, setOrderForm] = useState<OrderForm[]>([])
    const { users } = useAuth()

    const fetchKeyTypes = useCallback(async (mounted: boolean) => {
        if (mounted) {
            try {
                setStatus("LOADING")
                const response = await getKeyTypes({ pageno: orderData.pageno, pagesize: orderData.pagesize, sort: orderData.sort, sortDirection: orderData.sortdirection }, users.token)
                const tempOrderForm: OrderForm[] = []
                const orderObj: Record<string, any> = {}
                for (let keyData of response.data) {
                    tempOrderForm.push({
                        name: keyData._id,
                        label: keyData.name,
                        key: keyData._id,
                        type: "orderInput",
                        required: false,
                        value: '',
                        features: [{
                            label: 'Location Tracking', active: keyData['location_tracking'],
                        }, {
                            label: 'SIM Tracking', active: keyData['sim_tracking']
                        }, {
                            label: 'EMI Notifications', active: keyData['emi_notification']
                        }, { label: 'Marketing Notifications', active: keyData['marketing_notification'] }, {
                            label: 'Video Notifications', active: keyData['video_notification']
                        }]
                    })
                    orderObj[keyData._id] = ''
                }
                // setOrders(orderObj)
                setOrderForm(tempOrderForm)
                setStatus("SUCCESS")
            } catch (error) {
                console.log("Fetch key types error ", error)
                setStatus("ERROR")
            }

        }
    }, [])

    useEffect(() => {
        //Get key types
        let mounted = true

        fetchKeyTypes(mounted)

        return () => {
            mounted = false
        }

    }, [])
    
    useEffect(() => {
        navigation.setOptions({
            title: "Add Order",
            headerTransparent: true,
            headerLeft: () => (
                <HeaderLeft navigation={navigation} />
            )
        })
    }, [navigation])


    const handleReset = () => {

    }

    const addOrder = async () => {
        try {
            setStatus("SUBMIT")
            const keys: Array<{ keytype: string, asked: number, fulfilled: number }> = []
            for (let order of orderForm) {
                keys.push({
                    keytype: order.key,
                    asked: +order.value,
                    fulfilled: 0
                })
            }

            const apiData: any = {
                data: {
                    type: "buy",
                    keys: keys
                }
            }
            console.log("API data is here for order ", apiData)
            const response = await addOrders(apiData, users.token)

            if (response.success) {
                Alert.alert('Order', 'Order Add', [{
                    text: "Ok",
                    onPress: () => {
                        navigation.navigate(SCREENS.AdminDashboard)
                    }
                }]);
            }
            setStatus("SUCCESS")

        } catch (error) {
            console.log("Error while adding order ", error)
            setStatus("ERROR")
        }
    }

    const handleSubmit = async () => {
        console.log("Form submission ", orderForm)
        await addOrder()

    }

    return (
        <View style={[styles.orderContainer]}>
            <View style={[styles.contentContainer]}>
                {status === "LOADING" && <Loader center={true} />}
                {status === "SUBMIT" && <Overlay>
                    <Loader center={true} />
                </Overlay>}
                {(status === "SUCCESS" || status === "SUBMIT") && <View>
                    <FlatList
                        data={orderForm}
                        renderItem={() => null}
                        keyExtractor={(item) => item.key}
                        ListHeaderComponent={() => (
                            <>

                                <Forms formFields={orderForm} formState={orderForm} setFormState={setOrderForm} errors={errors} setErrors={setErrors} />
                                <Button variant="darker" title="Submit" onPress={handleSubmit} style={styles.btn} />
                                <Footer />
                            </>

                        )}
                    />
                </View>}
            </View>
            {/* <View style={styles.buttonRow}>
            </View> */}
        </View>
    )
}

const styles = StyleSheet.create({
    orderContainer: {
        flex: 1,
        marginHorizontal: scaleSM(15),
        marginTop: "20%"
    },
    contentContainer: {
        flex: 1
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        gap: 8,
    },
    btn: {
        flex: 1,
        marginHorizontal: scaleSM(2),
        width: "98%"
    },
})

export default AddOrder