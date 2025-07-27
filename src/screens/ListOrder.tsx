import { useTheme } from "../theme/ThemeProvider"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native"
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../constant"
import { useAuth } from "../context/AuthContext"
import { Button } from "../components/Button"
import { Card } from "../components/Card"
import { deleteOrder, getlistOrder } from "../services/orders"
import NoDataFound from "../components/NoDataFound"
import Loader from "../components/Loader"
import ModalME52 from "../components/Modal"
import HeaderLeft from "../components/HeaderLeft"
import SearchInput from "../components/SearchInput"
import { SCREENS, OrderStackParamList } from "../navigation/AppNavigator"

type STATUS = "LOADING" | "SUCCESS" | "ERROR" | "NO_DATA"

const ListOrder = ({ route, navigation }: any) => {

    const { colors } = useTheme()
    const { users } = useAuth()
    const [listOrder, setListOrder] = useState({
        data: [] as Array<any>,
        pageno: 1,
        pagesize: 10,
        sort: 'createdAt',
        sortDirection: -1,
        search: ""
    })
    const [status, setStatus] = useState<STATUS>("NO_DATA")
    const [modalData, setModalData] = useState({
        type: "",
        visible: false,
        message: "",
        name: "",
        data: {
            category: "",
            item: ""
        }
    })

    const fetchOrder = async (mounted: boolean) => {
        console.log("COMPONENET mounted ", mounted)
        if (mounted) {
            setStatus("LOADING")
            try {

                const response = await getlistOrder({
                    id: users.id,
                    pageno: 1,
                    pagesize: listOrder.pagesize,
                    sort: listOrder.sort,
                    sortDirection: listOrder.sortDirection,
                    search: listOrder.search
                }, users.token)

                const listData = response.data;

                console.log("List data is here ", listData?.length);

                if (listData.length === 0) {
                    setStatus("NO_DATA")
                    return;
                }

                setListOrder((prev) => ({
                    ...prev,
                    data: [...listData]
                }))

                setStatus("SUCCESS")

            } catch (error) {
                console.log("Error while listing orders ", error)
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
    }, [listOrder.search])

    useEffect(() => {
        navigation.setOptions({
            title: "Orders",
            headerTransparent: true,
            headerLeft: () => (
                <HeaderLeft navigation={navigation} />
            )
        })
    }, [navigation])

    const handleLoadMore = () => {
        console.log("handleLoadMore");
        if (status !== "LOADING") {
            setListOrder((prev) => ({ ...prev, pageno: prev.pageno + 1 }))
            // fetchOrder(true)
        }
    }

    const renderFooter = () => {
        if (status === "LOADING") {
            return <Loader />
        }
        return null
    }

    const openModal = (type: string, toCall: string, item: any) => {
        let message = "You won’t be able to revert Customer!"
        let name = "Delete"

        if (type == "delete") {
            if (toCall === "unlock") {
                message = "You want to unlock the Order !"
                name = "Yes"
            } else if (toCall == "lock") {
                message = "You want to lock the Order !"
                name = "Yes"
            }
        }

        setModalData((prev) => ({ ...prev, visible: true, type: type, message: message, name: name, data: { ...prev.data, category: toCall, item: item } }))
    }

    const deleteSelectedOrder = async (data: any) => {
        try {
            setModalData((prev) => ({ ...prev, visible: false }))
            setStatus("LOADING")

            const response = await deleteOrder({ _id: data.item._id }, users.token)
            console.log("Delete customer response in list customer ", response)
            if (response.success) {
                const prevData = listOrder.data.filter((d) => d._id !== data.item._id)
                setListOrder((prev) => ({ ...prev, data: prevData }))
                if (prevData.length !== 0) {
                    setStatus("SUCCESS")
                } else {
                    setStatus("NO_DATA")
                }
                setModalData((prev) => ({
                    ...prev,
                    visible: true,
                    type: "success",
                    message: "Your Order has been deleted successfully!",
                    name: "Ok"
                }))
            } else {
                console.log("Fail to delete customer ", response)
            }


        } catch (error) {
            console.log("Error while deleting customer ", error)
            setStatus("SUCCESS")
        }
    }

    const onClose = () => {
        setModalData((prev) => ({ ...prev, visible: false, type: "" }))
    }

    const onConfirm = async (data: { category: string, item: any }) => {

        console.log("User confirmed ", data)
        switch (data.category) {
            case "delete":
                //Delete customer
                await deleteSelectedOrder(data)
                break;

            case "unlock":
            case "lock":
                //Lock/Unlock customer    

                break
            default:
                break;
        }

    }

    const onSearchInput = (value: string) => {
        setListOrder((prev) => ({ ...prev, search: value }))
    }

    const redirectToOrderDetails = (orderId: string, viewOnly?: boolean) => {
        navigation.navigate(SCREENS.AddEditOrder as keyof OrderStackParamList, {
            orderId, viewOnly
        });
    }

    const renderItems = ({ item }: any) => {
        return (
            <Card key={item.id} style={styles.card}>
                <View style={[styles.contentContainer]}>
                    <View style={styles.typeContainer}>
                        <Text style={styles.type}>
                            {item.type}
                        </Text>
                    </View>
                    <View style={styles.detail}>
                        <Text style={[styles.label, { color: colors.textDark }]}>
                            Order Id:
                        </Text>
                        <Text style={styles.value}>
                            {item.orderId}
                        </Text>
                    </View>
                    <View style={styles.detail}>
                        <Text style={[styles.label, { color: colors.textDark }]}>
                            Created:
                        </Text>
                        <Text style={styles.value}>
                            {item.createdAt}
                        </Text>
                    </View>
                    <View style={styles.detail}>
                        <Text style={[styles.label, { color: colors.textDark }]}>
                            Status:
                        </Text>
                        <Text style={[styles.statusvalue, { backgroundColor: item.status === 'pending' ? colors.accent : colors.accent }]}>
                            {item.status}
                        </Text>
                    </View>
                    <View style={styles.detail}>
                        <Text style={[styles.label, { color: colors.textDark }]}>
                            Order For:
                        </Text>
                        <Text style={styles.value}>
                            {item.orderFor.name}
                        </Text>
                    </View>
                    <View style={styles.detail}>
                        <Text style={[styles.label, { color: colors.textDark }]}>
                            Order Keys:
                        </Text>
                        <Text style={styles.value}>
                            {item.orderId}
                        </Text>
                    </View>
                </View>
                <View style={[styles.buttonContainer]}>
                    <Button
                        title={"View"}
                        onPress={() => redirectToOrderDetails(item._id, true)}
                        variant={item.is_blocked ? "outline_orange" : "orange"}
                        style={styles.buttonOrange}
                        left={true}
                        smaller={true}
                    />
                    <Button
                        title="Edit"
                        onPress={() => redirectToOrderDetails(item._id)}
                        variant="outline_darker"
                        style={styles.button}
                        smaller={true}
                    />
                    <Button
                        title="Delete"
                        onPress={() => openModal("delete", "delete", item)}
                        variant="darker"
                        style={styles.button}
                        smaller={true}
                    />
                </View>
            </Card >
        )
    }

    return (
        <View style={{ marginTop: "20%" }}>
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
                        <NoDataFound />
                    </View>
                )
            }
            {
                (status === "SUCCESS" && (
                    <View style={styles.page}>
                        <SearchInput
                            placeholder={'Search Orders'}
                            leftIcon={true}
                            onSearchInput={value => onSearchInput(value)}
                            value={listOrder.search}
                        />
                        <FlatList
                            data={listOrder.data}
                            renderItem={renderItems}
                            keyExtractor={(item) => item._id}
                            onEndReachedThreshold={0.8}
                            onEndReached={() => handleLoadMore()}
                            ListFooterComponent={renderFooter}
                        />
                    </View>
                ))
            }
            <ModalME52
                type={modalData.type as any}
                onClose={onClose}
                onSuccess={(toCall) => onConfirm(toCall)}
                message={modalData.message}
                name={modalData.name}
                visible={modalData.visible}
                data={modalData.data}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    page: {
        margin: 10
    },
    card: {
        margin: 0,
        marginTop: 10,
        marginBottom: 10,
        padding: 0,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 5,
        elevation: 5,
    },
    contentContainer: {
        padding: 20,
    },
    typeContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    type: {
        backgroundColor: '#d3d3d3',
        borderRadius: 20,
        paddingTop: 2,
        paddingBottom: 2,
        paddingRight: 10,
        paddingLeft: 10
    },
    buttonContainer: {
        padding: 20,
        borderRadius: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#eee'
    },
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
    label: {
        fontWeight: 500,
    },
    name: {
        fontWeight: 500,
        paddingBottom: 5,
    },
    detail: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 5
    },
    value: {
        marginLeft: 5
    },
    statusvalue: {
        marginLeft: 5,
        borderRadius: 20,
        paddingRight: 10,
        paddingLeft: 10
    },
    image: {
        width: 55,
        height: 55,
        borderRadius: 5,
        marginRight: '5%'
    },
    shareIcon: {
        position: 'absolute',
        right: '-30%',
        top: '-10%'
    },
    button: {
        width: '30%',
        height: 38,
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 5,
        paddingRight: 0,
        justifyContent: 'center',
    },
    buttonOrange: {
        width: 110,
        height: 38,
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 5,
        paddingRight: 0,
        justifyContent: 'center',
    },
    filterContent: {
        width: "47%",
        height: 55,
        backgroundColor: "#fff",
        flexDirection: 'row',
        paddingLeft: 20,
        justifyContent: "space-between"
    },
    margin6: {
        marginRight: 6
    },
    filterRow: {
        flexDirection: 'row',
        gap: 14,
        marginBottom: 20,
        alignItems: 'center'
    }
})

export default ListOrder