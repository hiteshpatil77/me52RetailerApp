import { SCREEN_HEIGHT } from "../constant"
import { Button } from "../components/Button"
import Forms from "../components/Forms"
import { useCallback, useEffect, useState, useLayoutEffect } from "react"
import { Alert, FlatList, ScrollView, StyleSheet, View } from "react-native"
import { useAuth } from "../context/AuthContext"

import { addOrder, updateOrder, getKeyTypes, getOrderById } from "../services/orders"

import Loader from "../components/Loader"
import { SCREENS } from "../navigation/AppNavigator"
import Overlay from "../components/Overlat"
import Footer from "../components/Footer"
import { scaleSM } from "../utility/helpers"
import HeaderLeft from "../components/HeaderLeft"
import { OrderStackParamList } from "../navigation/AppNavigator"
import { RouteProp, useRoute } from '@react-navigation/native';
interface OrderForm {
    name: string,
    label: string,
    readonly?: boolean,
    key: string,
    type: "orderInput",
    required: boolean,
    features: Array<Record<string, any>>,
    value: any
}

const AddEditOrder = ({ navigation }: any) => {

    const route = useRoute<RouteProp<OrderStackParamList, 'AddOrder'>>();
    const orderId = route.params?.orderId;
    const viewOnly = route.params?.viewOnly;

    // const [orders, setOrders] = useState<Record<string, any>>({
    //     goldenKey: '',
    //     superKey: ''
    // })

    const [orderData, setOrderData] = useState({
        pageno: 1,
        pagesize: 100
    })
    const [keyMap, setKeyMap] = useState<any>({})
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState<"LOADING" | "SUCCESS" | "ERROR" | "SUBMIT">("SUCCESS")
    const [orderForm, setOrderForm] = useState<OrderForm[]>([])
    const { users } = useAuth()

    const fetchOrderDetails = useCallback(async (mounted: boolean, id: string) => {
        if (id && mounted) {
            try {

                setStatus("LOADING")
                const response = await getOrderById(id, users.token)

                const keys = response?.data?.keys;
                console.log(keys)
                const keymap: any = {};
                keys?.forEach((key: any) => {
                    if (key?.keytype?._id)
                        keymap[key.keytype._id] = key.asked;
                });
                console.log(keymap)
                setKeyMap({ ...keymap })

            } catch (error) {
                console.log("Fetch key types error ", error)
                console.log(error)
                setStatus("ERROR")
            }

        }
    }, [])

    const fetchKeyTypes = useCallback(async (mounted: boolean) => {
        if (mounted) {
            try {
                setStatus("LOADING")
                const response = await getKeyTypes({
                    pageno: orderData.pageno,
                    pagesize: orderData.pagesize,
                }, users.token)

                const tempOrderForm: OrderForm[] = []
                const orderObj: Record<string, any> = {}

                console.log(keyMap);
                for (let keyData of response?.data) {
                    console.log(" ");
                    console.log(keyData._id);
                    console.log(keyMap.hasOwnProperty(keyData._id));

                    tempOrderForm.push({
                        name: keyData._id,
                        label: keyData.name,
                        key: keyData._id,
                        type: "orderInput",
                        required: false,
                        ...(viewOnly ? { readonly: viewOnly } : {}),
                        value: keyMap.hasOwnProperty(keyData._id) ? (keyMap[keyData._id]).toString() : '',
                        features: [
                            { label: 'Location Tracking', active: keyData['location_tracking'], },
                            { label: 'SIM Tracking', active: keyData['sim_tracking'] },
                            { label: 'EMI Notifications', active: keyData['emi_notification'] },
                            { label: 'Marketing Notifications', active: keyData['marketing_notification'] },
                            { label: 'Video Notifications', active: keyData['video_notification'] }
                        ]
                    })
                    orderObj[keyData._id] = ''
                }
                console.log(tempOrderForm);

                // setOrders(orderObj)
                setOrderForm(tempOrderForm)
                setStatus("SUCCESS")

            } catch (error) {
                console.log("Fetch key types error ", error)
                setStatus("ERROR")
            }

        }
    }, [keyMap])

    useEffect(() => {
        //Get key types
        let mounted = true

        console.log("orderId", orderId);
        console.log("viewOnly", viewOnly);

        if (orderId)
            fetchOrderDetails(mounted, orderId)
        else
            fetchKeyTypes(mounted)

        return () => {
            mounted = false
        }

    }, [])

    useEffect(() => {
        fetchKeyTypes(true)
    }, [keyMap])

    useEffect(() => {
        navigation.setOptions({
            title: viewOnly ? "View Order" : orderId ? "Edit Order" : "Add Order",
            headerTransparent: true,
            headerLeft: () => (
                <HeaderLeft navigation={navigation} />
            )
        })
    }, [navigation])

    const handleReset = () => {

    }

    const submitForm = async () => {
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
                    ...(orderId ? { _id: orderId } : {}),
                    type: "buy",
                    keys: keys
                }
            }

            console.log("API data is here for order ", apiData)
            const response = orderId ? await updateOrder(apiData, users.token) : await addOrder(apiData, users.token)

            if (response.success) {
                Alert.alert('Order', `Your Order ${orderId ? 'Updated' : 'Added'} successfully`, [{
                    text: "Ok",
                    onPress: () => {
                        navigation.goBack()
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
        await submitForm();
    }

    return (
        <View style={[styles.orderContainer]}>
            <View style={[styles.contentContainer]}>
                {status === "LOADING" && <Loader center={true} />}
                {status === "SUBMIT" && <Overlay>
                    <Loader center={true} />
                </Overlay>}
                {(status === "SUCCESS" || status === "SUBMIT") &&
                    <>
                        <Forms
                            formFields={orderForm}
                            formState={orderForm}
                            setFormState={setOrderForm}
                            errors={errors}
                            setErrors={setErrors}
                        />
                        {
                            !viewOnly ?
                                <Button variant="darker" title="Submit" onPress={handleSubmit} style={styles.btn} /> :
                                null
                        }
                        {/* <Footer /> */}
                    </>
                }
            </View>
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
        marginHorizontal: scaleSM(2),
        width: "98%"
    },
})

export default AddEditOrder