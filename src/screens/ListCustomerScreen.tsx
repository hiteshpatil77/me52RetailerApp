import { useTheme } from "../theme/ThemeProvider"
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { useFocusEffect } from "@react-navigation/native"
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../constant"
import { useAuth } from "../context/AuthContext"
import { deleteCustomer, getlistCustomers } from "../services/customer"
import { Card } from "../components/Card"
import { SCREENS } from "../navigation/AppNavigator"
import { Button } from "../components/Button"
import { boxShadow, width } from "../styles/styles"
import HeaderLeft from "../components/HeaderLeft"
import NoDataFound from "../components/NoDataFound"
import Loader from "../components/Loader"
import SearchInput from "../components/SearchInput"
import Filter from "../assets/filter.svg"
import BottomSheet, { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet"
import ModalME52 from "../components/Modal"
import { calculateEMISchedule, scaleSM } from "../utility/helpers"
import AllFilter from "../assets/menu_all.svg"
import AllFilterWhite from "../assets/menu_all_white.svg"
import Uninstalled from "../assets/uninstall.svg"
import ActiveUser from "../assets/active.svg"
import InactiveUser from "../assets/inactive.svg"
import Lockfilter from "../assets/lock_filter.svg"
import LockfilterWhite from "../assets/lock_filter_white.svg"
import Unlockfilter from "../assets/unlock_filter.svg"
import UnlockfilterWhite from "../assets/unlock_filter_white.svg"
import Forms from "../components/Forms"


type STATUS = "LOADING" | "SUCCESS" | "ERROR" | "NO_DATA"

const ListCustomer = ({ route, navigation }: any) => {

    const filterFormStructure = [
        {
            type: "twoColumn",
            key: "countryState",
            component: [
                {
                    name: "country",
                    label: "Country",
                    type: "countrySelection",
                    key: "country",
                    required: true,
                    value: "",
                    errors: ""
                },
                {
                    name: "state",
                    label: "State",
                    key: "state",
                    required: true,
                    type: "stateSelection",
                    value: "",
                    errors: ""
                },

            ]
        },
        {
            type: "twoColumn",
            key: "cityPincode",
            component: [
                {
                    name: "city",
                    label: "City",
                    key: "city",
                    required: true,
                    type: "citySelection",
                    value: "",
                    errors: ""
                },
                {
                    name: "pincode",
                    label: "Pincode",
                    type: "number",
                    key: "pincode",
                    required: true,
                    value: "",
                    errors: ""
                },

            ]
        },
        {
            name: "loanByCompany",
            label: "Loan by Company Name",
            type: "dropdown",
            options: [],
            key: "loanByCompany",
            required: true,
            multiple: false,
            listModal: "MODAL",
            search: true,
            apiDetails: { key: "ledger" },
            value: "",
            errors: ""
        },
        {
            type: "twoColumn",
            key: "keyTypeLoanCreatedDate",
            component: [
                {
                    name: "keyType",
                    label: "Key Type",
                    type: "dropdown",
                    key: "keyType",
                    options: [],
                    search: true,
                    listModal: "MODAL",
                    required: true,
                    multiple: false,
                    apiDetails: { key: "keyType" },
                    value: "",
                    errors: ""
                },
                {
                    name: "emiDate",
                    label: "EMI Date",
                    type: "date",
                    key: "emiDate",
                    required: true,
                    value: "",
                    errors: ""
                },
            ]
        },
        {
            name: "installmentType",
            label: "Installment Type",
            type: "dropdown",
            options: [
                { value: "daily", label: "Daily" },
                { value: "weekly", label: "Weekly" },
                { value: "monthly", label: "Monthly" },
                { value: "yearly", label: "Yearly" },
            ],
            key: "installmentType",
            required: true,
            multiple: false,
            value: "",
            errors: ""
        },
    ]
    const { colors } = useTheme()
    const { users } = useAuth()
    const [listCustomer, setListCustomer] = useState({
        data: [

        ] as Array<any>,
        pageno: 1,
        pagesize: 10,
        sort: 'name',
        sortDirection: -1,
        search: ""
    })
    const [status, setStatus] = useState<STATUS>("LOADING")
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

    const [filters, setFilters] = useState(filterFormStructure)
    const [errors, setErrors] = useState({})
    const [applyFilters, setApplyFilters] = useState({
        all: true,
        active: false,
        inactive: false,
        locked: false,
        unlocked: false,
        uninstalled: false
    })

    const bottomSheetRef = useRef<BottomSheetModal>(null)
    const snapPoints = useMemo(() => ["100%"], [])


    const fetchCustomer = async (mounted: boolean, filter = null) => {
        if (mounted) {
            setStatus("LOADING")
            try {
                const response = await getlistCustomers({ pageno: listCustomer.pageno, pagesize: listCustomer.pagesize, sort: listCustomer.sort, sortDirection: listCustomer.sortDirection, search: listCustomer.search }, users.token, filter)

                let listData = response.data
                if (listData) {
                    console.log("List data is here ", listData)
                    if (listData.length === 0) {
                        setStatus("NO_DATA")
                        return;
                    }

                    listData = listData.map((listD: any) => {
                        const loanDetails = listD.device.loan
                        const calculateSchedule = calculateEMISchedule(loanDetails.actual_price, loanDetails.down_payment, loanDetails.installment_type, loanDetails.no_of_emis, loanDetails.emi_start_date)
                        if (calculateSchedule.emiDates[0].date.indexOf('NaN') === -1) {
                            listD.loan_date = `${calculateSchedule.emiDates[0].date} - ${calculateSchedule.emiDates[calculateSchedule.emiDates.length - 1].date}`
                        }
                        console.log("Calculated Schedule is here   listDa ", listD?.length)
                        return listD
                    })

                    setListCustomer((prev) => ({
                        ...prev,
                        data: [...listData]
                    }))
                    setStatus("SUCCESS")
                } else {
                    setStatus("NO_DATA")
                }

            } catch (error) {
                console.log("Error while listing customer ", error)
                setStatus("SUCCESS")
            }
        }
    }

    useFocusEffect(useCallback(() => {
        let mounted = true
        
        return () => {
            console.log("Unmounting listCustomer....")
            mounted = false
            bottomSheetRef.current?.close()
            // setListCustomer({
            //     data: [

            //     ] as Array<any>,
            //     pageno: 1,
            //     pagesize: 10,
            //     sort: 'name',
            //     sortDirection: -1,
            //     search: ""
            // })
            // setStatus("LOADING")
            // setModalData({
            //     type: "",
            //     visible: false,
            //     message: "",
            //     name: "",
            //     data: {
            //         category: "",
            //         item: ""
            //     }
            // })
            // setFilters(filterFormStructure)
            // setErrors({})
            // setApplyFilters({
            //     all: true,
            //     active: false,
            //     inactive: false,
            //     locked: false,
            //     unlocked: false,
            //     uninstalled: false
            // })
        }
    }, []))

    useLayoutEffect(() => {
        navigation.setOptions({
            title: 'Customers',
            headerTransparent: true,
            headerLeft: () => (
                <HeaderLeft navigation={navigation} />
            )
        })
    }, [navigation])

    useEffect(() => {
        let monuted = true

        let timeout = setTimeout(() => {
            fetchCustomer(monuted)
        }, 500)

        return () => {
            monuted = false
            clearTimeout(timeout)
        }

    }, [listCustomer.search])

    const openDetailPage = (item: any) => {
        console.log("Open detail page ", item)
        navigation.navigate(SCREENS.AddCustomer, { data: item, value: 'update' })
    }

    const onSearchInput = (input: string) => {
        console.log("On search input is here ", input)
        setListCustomer((prev) => ({ ...prev, search: input }))
    }

    const onClose = () => {
        setModalData((prev) => ({ ...prev, visible: false, type: "" }))
    }

    const deleteCust = async (data: any) => {
        try {
            setModalData((prev) => ({ ...prev, visible: false }))
            setStatus("LOADING")

            const response = await deleteCustomer({ _id: data.item._id }, users.token)
            console.log("Delete customer response in list customer ", response)
            if (response.success) {
                const prevData = listCustomer.data.filter((d) => d._id !== data.item._id)
                setListCustomer((prev) => ({ ...prev, data: prevData }))
                if (prevData.length !== 0) {
                    setStatus("SUCCESS")
                } else {
                    setStatus("NO_DATA")
                }
                setModalData((prev) => ({ ...prev, visible: true, type: "success", message: "Your record has been deleted successfully!", name: "Ok" }))
            } else {
                console.log("Fail to delete customer ", response)
            }


        } catch (error) {
            console.log("Error while deleting customer ", error)
            setStatus("SUCCESS")
        }
    }

    const onConfirm = async (data: { category: string, item: any }) => {

        console.log("User confirmed ", data)
        switch (data.category) {
            case "delete":
                //Delete customer
                await deleteCust(data)
                break;

            case "unlock":
            case "lock":
                //Lock/Unlock customer    

                break
            default:
                break;
        }

    }

    const openModal = (type: string, toCall: string, item: any) => {
        let message = "You won’t be able to revert Customer!"
        let name = "Delete"

        if (type == "delete") {
            if (toCall === "unlock") {
                message = "You want to unlock the Device !"
                name = "Yes"
            } else if (toCall == "lock") {
                message = "You want to lock the Device !"
                name = "Yes"
            }
        }

        setModalData((prev) => ({ ...prev, visible: true, type: type, message: message, name: name, data: { ...prev.data, category: toCall, item: item } }))
    }

    const handleLoadMore = () => {
        // setListCustomer((prev) => ({...prev, pageno: prev.pageno + 1}))
        // fetchCustomer(true)
    }

    const onFilterChange = (key: string, prevState: boolean) => {

        setApplyFilters((prev) => {
            let all = false
            let count = 0

            if (key === "all") {
                all = true
                for (let p in prev) {
                    prev[p as keyof typeof prev] = false
                }
                return { ...prev, all: all }
            } else {
                if (!prevState) {
                    all = false
                } else {
                    for (let pr in prev) {
                        if (pr !== "all" && pr !== key) {

                            if (!prev[pr as keyof typeof prev]) {
                                count++
                            }
                        }
                    }
                    if (prevState) count++
                    if (Object.keys(prev).length - 1 === count) all = true
                }
            }

            return { ...prev, [key]: !prevState, "all": all }
        })
    }

    const renderItems = ({ item }: any) => {
        return (
            <Card key={item.id} style={cardstyles.card}>
                <View style={[cardstyles.cardContainer]}>
                    <View style={[cardstyles.contentContainer]}>
                        <View style={cardstyles.imageCard}>
                            <Image
                                style={cardstyles.image}
                                source={item.photo ? { uri: item.photo } : require('../assets/image_placeholder.png')}
                                alt={item.name}
                                resizeMode="cover"
                            />
                            <Text style={cardstyles.active}>{item.is_blocked ? 'Blocked' : 'Active'}</Text>
                        </View>
                        <View style={cardstyles.personalCard}>
                            <View style={cardstyles.nameBlock}>
                                <Text style={[cardstyles.name, { color: colors.textDark }]}>{item.name}</Text>
                                <TouchableOpacity activeOpacity={0.8} style={[cardstyles.shareIcon]} onPress={() => { Alert.alert("API pending") }}>
                                    <Image source={require('../assets/share_icon.png')} />
                                </TouchableOpacity>
                            </View>
                            <Text style={[{ color: colors.textLight }]}>{item.email}</Text>
                            <Text style={[{ color: colors.textLight }]}>{item.phone_country_code.indexOf("+") != -1 ? item.phone_country_code : `+${item.phone_country_code}`} <Text>{item.phone}</Text> / {item.alternate_phone_country_code.indexOf("+") != -1 ? item.alternate_phone_country_code : `+${item.alternate_phone_country_code}`} <Text>{item.alternate_phone}</Text></Text>
                            <Text style={[{ color: colors.textLight }]}>IMEI : {item.device.imei1}</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={[{ color: colors.textLight }]}>Loan By : {item.loan_company_by ?? 'Bajaj Finance Ltd'}</Text>
                        <Text style={[{ color: colors.textLight }]}>Loan Date : {item.loan_date ?? '25/06/2025 - 25/09/2025'}</Text>
                    </View>
                    <View style={[cardstyles.buttonContainer]}>
                        <Button title={item.is_blocked ? "Unlock" : "Lock"} onPress={() => openModal("delete", item.is_blocked ? "unlock" : "lock", item)} variant={item.is_blocked ? "outline_orange" : "orange"} style={cardstyles.buttonOrange} icon={"lock"} left={true} smaller={true} />
                        <Button title="Edit" onPress={() => openDetailPage(item)} variant="outline_darker" style={cardstyles.button} smaller={true} />
                        <Button title="Delete" onPress={() => openModal("delete", "delete", item)} variant="darker" style={cardstyles.button} smaller={true} />
                    </View>

                    {/* <TouchableOpacity onPress={() => openDetailPage(item)} activeOpacity={0.8}>
                        <Icon name="arrow-top-right" size={36} color={colors.text} />
                    </TouchableOpacity> */}
                </View>
            </Card>
        )
    }

    const handleApplyFilter = (applyf: any) => {
        bottomSheetRef.current?.close()
        fetchCustomer(true, applyf)
    }

    const renderFooter = () => {
        if (status === "LOADING") {
            return <Loader />
        }
        return null
    }

    const openDrawer = () => {
        console.log("Opening drawer ", bottomSheetRef.current)
        bottomSheetRef.current?.present()
    }

    const handleOnChanges = useCallback((index: number) => {
        console.log("Handle on change index ", index)
    }, [])

    return (
        <View style={{ flex: 1, marginTop: "20%" }}>
            {status == "LOADING" &&
                (
                    // <View style={[cardstyles.loaderContainer]}>
                    //     <ActivityIndicator size="large" color={colors.primary} /> 
                    // </View>
                    <Loader center={true} />
                )
            }
            {
                (status == "ERROR") && (
                    <View style={[styles.loaderContainer]}>
                        <NoDataFound />
                    </View>
                )
            }
            {
                ((status === "SUCCESS" || status === "NO_DATA") && (
                    <View>
                        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginHorizontal: scaleSM(5) }}>
                            <SearchInput placeholder={"Search Users"} leftIcon={true} widthP={"82%"} onSearchInput={(value) => onSearchInput(value)} value={listCustomer.search} />
                            <TouchableOpacity style={[{ width: 45, height: 50, backgroundColor: "#fff", borderRadius: 16, alignItems: "center", justifyContent: "center" }, boxShadow]} activeOpacity={0.8} onPress={openDrawer}>
                                <Filter />
                            </TouchableOpacity>
                        </View>
                        {
                            status === "NO_DATA" && (
                                <View style={[styles.loaderContainer]}>
                                    <NoDataFound />
                                </View>
                            )
                        }
                        {
                            status === "SUCCESS" && (
                                <View style={{ marginHorizontal: scaleSM(10) }}>
                                    <FlatList
                                        data={listCustomer.data}
                                        renderItem={renderItems}
                                        keyExtractor={(item) => item._id}
                                        style={{ height: '90%' }}
                                    // onEndReachedThreshold={0.6}
                                    // onEndReached={handleLoadMore}
                                    // ListFooterComponent={renderFooter}
                                    />
                                </View>
                            )
                        }
                    </View>
                ))
            }
            <ModalME52 type={modalData.type as any} onClose={onClose} onSuccess={(toCall) => onConfirm(toCall)} message={modalData.message} name={modalData.name} visible={modalData.visible} data={modalData.data} />
            <BottomSheetModal
                ref={bottomSheetRef}
                // onChange={handleOnChanges}
                index={0}
                snapPoints={snapPoints}
                enablePanDownToClose={true}
            >
                <BottomSheetView style={{ flex: 1 }}>
                    {/* <Text style={{color: colors.text}}>Yayyy!!! drawer open</Text> */}
                    <View style={{ marginHorizontal: scaleSM(25) }}>
                        <View style={[styles.filterRow]}>
                            <TouchableOpacity onPress={() => onFilterChange("all", applyFilters.all)} style={[styles.filterContent, boxShadow, { backgroundColor: applyFilters.all ? colors.orange : '#fff' }]} activeOpacity={0.8}>
                                <Text style={[{ color: applyFilters.all ? "#fff" : colors.textDarker, lineHeight: 24 }, styles.margin6]}>All</Text>
                                {applyFilters.all ? <AllFilterWhite /> : <AllFilter stroke={applyFilters.all ? "#fff" : colors.textDarker} strokeWidth={100} />}
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.filterContent, boxShadow, { backgroundColor: applyFilters.uninstalled ? colors.orange : '#fff' }]} onPress={() => onFilterChange("uninstalled", applyFilters.uninstalled)}>
                                <Text style={[{ color: applyFilters.uninstalled ? "#fff" : colors.textDarker }, styles.margin6]}>Uninstalled</Text>
                                <Uninstalled strokeWidth={100} stroke={applyFilters.uninstalled ? "#fff" : colors.textDarker} />
                            </TouchableOpacity>
                        </View>
                        <View style={[styles.filterRow]}>
                            <TouchableOpacity onPress={() => onFilterChange("active", applyFilters.active)} style={[styles.filterContent, boxShadow, { backgroundColor: applyFilters.active ? colors.orange : '#fff' }]} activeOpacity={0.8}>
                                <Text style={[{ color: applyFilters.active ? "#fff" : colors.textDarker, lineHeight: 24 }]}>Active</Text>
                                <ActiveUser stroke={applyFilters.active ? "#fff" : colors.textDarker} strokeWidth={100} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.filterContent, boxShadow, { backgroundColor: applyFilters.inactive ? colors.orange : '#fff' }]} onPress={() => onFilterChange("inactive", applyFilters.inactive)}>
                                <Text style={[{ color: applyFilters.inactive ? "#fff" : colors.textDarker }]}>Inactive</Text>
                                <InactiveUser stroke={applyFilters.inactive ? "#fff" : colors.textDarker} strokeWidth={100} />
                            </TouchableOpacity>
                        </View>
                        <View style={[styles.filterRow]}>
                            <TouchableOpacity onPress={() => onFilterChange("locked", applyFilters.locked)} style={[styles.filterContent, boxShadow, { backgroundColor: applyFilters.locked ? colors.orange : '#fff' }]} activeOpacity={0.8}>
                                <Text style={[{ color: applyFilters.locked ? "#fff" : colors.textDarker, lineHeight: 24 }]}>Locked</Text>
                                {applyFilters.locked ? <LockfilterWhite /> : <Lockfilter color={colors.textDark} />}
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.filterContent, boxShadow, { backgroundColor: applyFilters.unlocked ? colors.orange : '#fff' }]} onPress={() => onFilterChange("unlocked", applyFilters.unlocked)}>
                                <Text style={[{ color: applyFilters.unlocked ? "#fff" : colors.textDarker }]}>Unlocked</Text>
                                {applyFilters.unlocked ? <UnlockfilterWhite /> : <Unlockfilter />}
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{ marginHorizontal: 15 }}>
                        <Forms formFields={filters} formState={filters} setFormState={setFilters} errors={errors} setErrors={setErrors} />
                        <Button variant="darker" title="Apply" onPress={() => handleApplyFilter(applyFilters)} fullWidth={true} />
                    </View>
                </BottomSheetView>
            </BottomSheetModal>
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
    name: {
        fontSize: 18,
        fontWeight: 500,
        paddingBottom: 5,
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

const cardstyles = StyleSheet.create({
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
        marginLeft: 0,
        marginRight: 0,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    imageCard: {
        width: '30%',
        padding: 5, // Add padding inside the card
        borderRadius: 18,
        backgroundColor: '#fff',
        shadowOpacity: 0.2,
        elevation: 4,
        shadowColor: '#000',
        alignItems: 'center', // Center contents inside
        marginBottom: 10,
        marginRight: 10,
    },
    image: {
        width: '100%',
        aspectRatio: 1, // Ensures image is square
        borderRadius: 10,
    },
    active: {
        fontSize: 12,
        fontWeight: '500',
        color: '#555',
        backgroundColor: '#eee',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 20,
        marginTop: 8,
        overflow: 'hidden',
        textTransform: 'capitalize',
    },
    personalCard: {
        width: '70%',
        borderRadius: 18,
        padding: 5,
    },
    nameBlock: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    shareIcon: {
    },
    name: {
        fontSize: 18,
        fontWeight: 500,
        paddingBottom: 5,
    },
    cardContainer: {
        // flexDirection: 'row',
        // justifyContent: "space-between"
    },
    buttonContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: "space-around"
    },
    button: {
        width: '30%',
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 5,
        paddingRight: 0,
        justifyContent: 'center',
        marginRight: 4
    },
    contentContainer: {
        flexDirection: "row"
    },
    buttonOrange: {
        width: 110,
        height: 38,
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 5,
        paddingRight: 0,
        justifyContent: 'center',
        marginRight: 4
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

export default ListCustomer