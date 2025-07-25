import { Alert, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { boxShadow, btn, buttonRow, labelStyle, normalCard, root, width } from "../styles/styles"
import Forms from "../components/Forms"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { Card } from "../components/Card"
import { useTheme } from "../theme/ThemeProvider"
import { Button } from "../components/Button"
import SearchInput from "../components/SearchInput"
import { useAuth } from "../context/AuthContext"
import { getlistCustomers, uploadCustomerProof } from "../services/customer"
import Loader from "../components/Loader"
import { NavigationProp, useFocusEffect } from "@react-navigation/native"
import HeaderLeft from "../components/HeaderLeft"
import { SCREEN_WIDTH } from "../constant"
import { addNotificationService, updateNotificationService, getNotificationById } from "../services/notificattions"
import Overlay from "../components/Overlat"
import { SCREENS } from "../navigation/AppNavigator"
import Footer from "../components/Footer"
import { scaleSM, verticalScaleSM } from "../utility/helpers"

type STATUS = "SUCCESS" | "LOADING" | "ERROR" | "API_LOADING"

const AddEditNotification = ({ route, navigation }: { route: any, navigation: NavigationProp<any> }) => {


    const notificationId = route.params?.notificationId;

    const addNotificationFormTitleDescription = [
        {
            "label": "Title",
            "name": "title",
            "key": "title",
            "type": "text",
            "value": "",
            "required": true
        },
        {
            "label": "Description",
            "name": "description",
            "key": "description",
            "type": "text",
            "value": "",
            "required": true
        },
        {
            "label": "Images",
            "name": "images",
            "key": "images",
            "type": "uploadPicker",
            "value": [],
            "width": 100,
            "height": 70,
            "multiple": true,
            "no_of_frames": 10,
            "imageOrVideo": "image",
            "required": true
        },
        {
            "type": "twoColumn",
            "key": "datetime",
            component: [
                {
                    "label": "Date",
                    "name": "date",
                    "key": "date",
                    "type": "date",
                    "value": Math.floor(Date.now() / 1000),
                    "maxDate": Math.floor(Date.now() / 1000) + (86400 * 30),
                    "required": true
                },
                {
                    "label": "Time",
                    "name": "time",
                    "key": "time",
                    "type": "time",
                    "value": Math.floor(Date.now() / 1000),
                    "required": true
                },
            ]
        },
        {
            "name": "allUsers",
            "label": "All users with this key feature",
            "type": "checkbox",
            "key": "allUsers",
            "required": false,
            "value": "",
            "errors": "",
            "border": true
        }
    ]

    const [notification, setNotification] = useState<any>([])
    const [storedNotification, setStoredNotification] = useState<any>({})

    const [errors, setErrors] = useState({})
    const [showSelectedList, setShowSelectedList] = useState("select_more")
    const [status, setStatus] = useState<STATUS>("SUCCESS")
    const [usersList, setUsersList] = useState<Record<string, any>>({
        uList: [],
        selectedUserList: []
    })
    const [listData, setListData] = useState({
        pageno: 0,
        pagesize: 10,
        sort: "createdAt",
        sortDirection: -1,
        search: ""
    })
    const { colors } = useTheme()
    const { users } = useAuth()

    useFocusEffect(useCallback(() => {

        console.log("storedNotification useFocusEffect");

        const notis = addNotificationFormTitleDescription;
        if (storedNotification) {

            notis.forEach((noti: any) => {
                try {
                    if (noti.key === "allUsers") {

                        const recipients = storedNotification['recipients']?.map((recipient: any) => {
                            return {
                                ...recipient.user,
                                ...(recipient.device ? { device: { imei1: recipient.device } } : {})
                            }
                        });

                        console.log("recipients", recipients?.length);
                        if (recipients) {
                            console.log("SETTING SELECTED USERS");
                            setUsersList((prev) => {
                                return { ...prev, selectedUserList: [...recipients] }
                            })
                        }

                    } else if (storedNotification.hasOwnProperty(noti.key)) {


                        if (noti.key === "datetime") {

                            const datetime = new Date(storedNotification.datetime); // ISO string to Date

                            // Get the UTC midnight of that date
                            const midnightUTC = new Date(Date.UTC(
                                datetime.getUTCFullYear(),
                                datetime.getUTCMonth(),
                                datetime.getUTCDate()
                            ));

                            // Calculate date and time in seconds
                            const notidate = Math.floor(midnightUTC.getTime() / 1000); // seconds at start of day
                            const notitime = Math.floor((datetime.getTime() - midnightUTC.getTime()) / 1000); // time since midnight

                            console.log(notidate); // e.g. 1752883200
                            console.log(notitime); // e.g. 34153

                            noti.component[0].value = notidate
                            noti.component[1].value = notitime

                        } else {

                            noti.value = storedNotification[noti.key];

                        }


                    }
                } catch (err) {
                    console.log(err);
                }
            })

            setNotification([...notis]);
            //this is set here to trigger user load
            console.log("setListData");
            setListData({
                pageno: 1,
                pagesize: 10,
                sort: "createdAt",
                sortDirection: -1,
                search: ""
            })

        }

    }, [storedNotification]))

    useFocusEffect(useCallback(() => {

        console.log("notificationId", notificationId);

        if (notificationId) {
            fetchNotificationDetails(notificationId);
        }
        else {
            setNotification([...addNotificationFormTitleDescription]);
            //this is set here to trigger user load
            console.log("setListData");
            setListData({
                pageno: 1,
                pagesize: 10,
                sort: "createdAt",
                sortDirection: -1,
                search: ""
            })
        }

        return () => {
            setNotification(addNotificationFormTitleDescription)
            setListData({
                pageno: 0,
                pagesize: 10,
                sort: "name",
                sortDirection: -1,
                search: ""
            })
            setErrors({})
            setStatus("SUCCESS")
            setUsersList({ uList: [], selectedUserList: [] })
            setShowSelectedList("select_more")
        }
    }, []))

    const fetchNotificationDetails = useCallback(async (id: string) => {
        if (id) {
            try {

                setStatus("LOADING")
                const response = await getNotificationById(id, users.token)
                const notification = response?.data;
                console.log(" ");
                console.log(" ");
                console.log(" ");
                console.log(" ");
                console.log(" ");
                console.log("START");
                console.log("notification fetched", notification?._id);

                if (notification) {
                    setStoredNotification(notification);
                }

            } catch (error) {
                console.log("Fetch key types error ", error)
                console.log(error)
                setStatus("ERROR")
            }

        }
    }, [])

    // useEffect(() => {
    //     if(showSelectedList === "select_more"){
    //         loadUsers()
    //     }

    //     return () => {
    //         loadUsers()
    //     }
    // }, [])

    useLayoutEffect(() => {
        console.log("listData", listData);
        if (listData.pageno) {
            console.log("loadUsers useEffect", listData);
            loadUsers()
        }
    }, [listData])


    useEffect(() => {
        navigation.setOptions({
            title: notificationId ? 'Edit Image Notification' : 'Add Image Notification',
            headerTransparent: true,
            headerLeft: () => (
                <HeaderLeft navigation={navigation} />
            )
        })
    }, [navigation])

    const submitForm = async () => {
        try {
            const apiData: Record<string, any> = {}
            const apiDatakey = ["title", "description", "datetime", "recipients", "images"]
            let err = false
            for (let noti of notification) {
                if (noti.required) {
                    if (!noti.value) {
                        setErrors((prev) => ({ ...prev, [noti.key]: `${noti.label} is required` }))
                        err = true
                    } else {
                        setErrors((prev) => ({ ...prev, [noti.key]: null }))
                    }
                }
                if (noti.component) {
                    for (let notiComp of noti.component) {
                        if (notiComp.required) {
                            if (!notiComp.value) {
                                setErrors((prev) => ({ ...prev, [notiComp.key]: `${notiComp.label} is required` }))
                                err = true
                            } else {
                                setErrors((prev) => ({ ...prev, [notiComp.key]: null }))
                            }
                        }
                        apiData[notiComp.key] = notiComp.value
                    }
                } else {
                    apiData[noti.key] = noti.value
                }
            }

            if (err) return

            if (usersList.selectedUserList && usersList.selectedUserList.length === 0 && !apiData.allUsers) {
                Alert.alert("Notification", "Please select one user")
                return
            }

            setStatus("API_LOADING")
            const recipients = usersList.selectedUserList?.map((selUserList: any) => ({
                user: selUserList._id,
                device: selUserList.device.imei1
            }))

            console.log("API data before images ", apiData)
            const imagesUploaded = []

            if (apiData.images && apiData.images.length != 0) {
                for (let image of apiData.images) {
                    if (typeof image === 'string') {
                        imagesUploaded.push(image)
                    } else {
                        try {
                            const responseImage = await uploadCustomerProof({ file: image }, users.token)
                            console.log("responseImage");
                            console.log(responseImage);

                            if (responseImage && responseImage?.success && responseImage?.data?.secure_url) {
                                imagesUploaded.push(responseImage.data.secure_url)
                            }

                        } catch (error) {
                            Alert.alert("Notification", "Error while uploading image ")
                            console.log("Error while uploading image ", error)
                        }
                    }
                }
            }

            if (imagesUploaded.length != 0) {
                apiData["images"] = imagesUploaded
                apiData["recipients"] = recipients

                const dateInSeconds = apiData.date; // e.g. 1721376000
                const timeInSeconds = apiData.time; // e.g. 34153

                // Combine both to get the total timestamp in seconds
                const totalSeconds = dateInSeconds + timeInSeconds;

                // Convert to milliseconds for JavaScript Date
                const datetime = new Date(totalSeconds * 1000);

                // Assign ISO string to apiData.datetime
                apiData.datetime = datetime.toISOString();

                for (let apiDatak in apiData) {
                    if (!apiDatakey.includes(apiDatak)) {
                        delete apiData[apiDatak]
                    }
                }

                if (notificationId) {
                    apiData._id = notificationId;
                }

                console.log(`api data to ${notificationId ? 'Update' : 'Add'} notification `, apiData)
                const response = notificationId ? await updateNotificationService(apiData, users.token) : await addNotificationService(apiData, users.token);

                if (response && response.success) {
                    Alert.alert("Notification", `Notification ${notificationId ? 'Updated' : 'Added'} Successfully`, [
                        {
                            text: "Ok",
                            onPress: () => {
                                navigation.goBack()
                            }
                        }
                    ])
                } else {
                    console.log("Notification not added ", response)
                    Alert.alert("Notification", response.message, [
                        {
                            text: "Ok",
                            onPress: () => { }
                        }
                    ])
                }
                setStatus("SUCCESS")
            } else {
                Alert.alert("Image upload", "Images upload length zero")
                setStatus("ERROR")
            }
        } catch (error) {
            console.log("Error while adding notification on AddEditNotification screen ", error)
            setStatus("ERROR")
        }
    }

    const handleSubmit = () => {
        console.log("Submit notification ", notification)
        submitForm()
    }

    const loadUsers = async () => {
        console.log("\n");
        console.log("loadUsers");
        setStatus("LOADING")
        try {
            const response = await getlistCustomers({
                id: users.id,
                pageno: listData.pageno,
                pagesize: listData.pagesize,
                sort: listData.sort,
                sortDirection: listData.sortDirection,
                search: listData.search
            },
                users.token)

            let userListData = response.data

            if (userListData.length === 0) {
                return
            }

            const selectedUsers = usersList?.selectedUserList;
            console.log("\n");
            console.log("selectedUsers", selectedUsers.length);
            userListData = userListData?.map((uList: any) => {
                if (selectedUsers && selectedUsers.length !== 0) {
                    const isSelectedIndex = selectedUsers.findIndex((su: any) => su._id === uList._id)
                    if (isSelectedIndex !== -1) {
                        return { ...uList, check: true }
                    }
                }
                return { ...uList, check: false }
            })

            console.log("User list data ", userListData?.length)
            setUsersList((prev) => {
                return { ...prev, uList: [...userListData] }
            })
            setStatus("SUCCESS")
        } catch (error) {
            console.log("Error in loadUsers in add notifications ", error)
            setStatus("ERROR")
        }
    }

    const handleUserList = async (type: string) => {
        console.log("handleUserList");
        setShowSelectedList(type)
        if (type === "select_more") {
            //Show users list
            await loadUsers()
        } else {
            setUsersList((prev) => ({ ...prev, uList: [] }))
            //Show selected users
        }
    }

    const handleCheckboxSelect = (item: any) => {
        console.log("Handle checkbox select called ", item._id)
        if (!item.check) {
            const cloneUserList = [...usersList.uList]
            const selectedUser = cloneUserList.findIndex(cl => cl._id === item._id)
            if (selectedUser != -1) {
                cloneUserList[selectedUser] = { ...cloneUserList[selectedUser], check: true }
            }

            let cloneSelectedUserList = [...usersList.selectedUserList]
            const selectedUserIdx = cloneSelectedUserList.findIndex((scl) => scl._id === item._id)
            if (selectedUserIdx === -1) {
                cloneSelectedUserList = [...usersList.selectedUserList, { ...item, check: true }]
            }
            setUsersList((prev) => ({ ...prev, uList: cloneUserList, selectedUserList: cloneSelectedUserList }))

        } else {
            const cloneUserList = [...usersList.uList]
            const selectedUser = cloneUserList.findIndex(cl => cl._id === item._id)
            if (selectedUser != -1) {
                cloneUserList[selectedUser] = { ...cloneUserList[selectedUser], check: false }
            }

            let cloneSelectedUserList = [...usersList.selectedUserList]
            const selectedUserIdx = cloneSelectedUserList.findIndex((scl) => scl._id === item._id)
            if (selectedUserIdx !== -1) {
                cloneSelectedUserList = usersList.selectedUserList.filter((sul: any) => sul._id !== item._id)
            }

            setUsersList((prev) => ({ ...prev, uList: cloneUserList, selectedUserList: cloneSelectedUserList }))
        }
    }

    const onSearchChange = (input: string) => {
        console.log("onSearchChange", input);
        setListData((prev) => ({ ...prev, search: input }))
    }

    const renderItems = ({ item }: any) => {
        return (
            <View style={[styles.rowContainer]}>
                <View style={[boxShadow, { backgroundColor: "#fff", flexDirection: "row", alignItems: "center" }]}>
                    <Image source={{ uri: item?.device?.loan?.photo }} alt={item.name} resizeMode="cover" style={[styles.images]} />
                    <View style={[styles.contentContainer]}>
                        <View>
                            <Text style={[{ color: colors.text, fontSize: 18, fontWeight: 600 }]}>{item.name}</Text>
                            <Text style={[{ color: colors.text }]}>{`${item.phone_country_code.indexOf("+") != -1 ? item.phone_country_code : '+' + item.phone_country_code} ${item.phone}`}</Text>
                        </View>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => handleCheckboxSelect(item)}>
                            {item.check && <Image source={require("../assets/checkbox.png")} style={[styles.checkbox]} />}
                            {!item.check && <Image source={require("../assets/uncheckbox.png")} style={[styles.checkbox]} />}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <View style={[root, { marginTop: "20%" }]}>
            <View style={[root]}>
                {/* <Card style={normalCard}> */}
                {/* <ScrollView> */}
                {/* <Forms formFields={notification} formState={notification} setFormState={setNotification} errors={errors} setErrors={setErrors} colors={colors} />
                        <View style={[width]}>
                            <Text style={[labelStyle, {color: colors.text}]}>User list</Text> */}
                {/* Search bar for users */}
                {/* <SearchInput/>
                            <View style={[buttonRow]}>
                                <Button variant="outline" onPress={() => handleUserList("select_more")} title="Select More" style={btn}/>
                                <Button variant="outline" onPress={() => handleUserList("selected")} title="Selected" style={btn} />
                            </View> */}
                {status === "API_LOADING" && <Overlay>
                    <Loader center={true} />
                </Overlay>}
                <View style={[{ marginHorizontal: scaleSM(15) }]}>
                    <FlatList
                        data={showSelectedList === "select_more" ? usersList['uList'] : usersList['selectedUserList']}
                        renderItem={status === "SUCCESS" && !notification.find((noti: any) => noti.key === "allUsers")?.value ? renderItems : null}
                        keyExtractor={(item) => item._id}
                        extraData={showSelectedList === "select_more" ? usersList['uList'] : usersList['selectedUserList']}
                        ListHeaderComponent={
                            <View>
                                <Forms formFields={notification} formState={notification} setFormState={setNotification} errors={errors} setErrors={setErrors} colors={colors} />
                                {!notification.find((noti: any) => noti.key === "allUsers")?.value &&
                                    <>
                                        <Text style={[labelStyle, { color: colors.textDarker, marginTop: 20 }]}>User list</Text>
                                        <SearchInput placeholder="Search Users..." value={listData.search} onSearchInput={(e) => onSearchChange(e)} />
                                        <View style={[buttonRow, { marginBottom: 20 }]}>
                                            <Button variant="outline_orange" onPress={() => handleUserList("select_more")} title="Select More" style={btn} />
                                            <Button variant="outline_orange" onPress={() => handleUserList("selected")} title={`Selected`} style={styles.bttn} />
                                            {usersList.selectedUserList.length != 0 && <Text style={{ color: colors.orange, backgroundColor: "#F3931454", paddingVertical: 5, paddingHorizontal: 7, borderRadius: 5, position: 'absolute', right: '2%' }}>{usersList.selectedUserList.length}</Text>}
                                        </View>
                                    </>
                                }
                                {status === "LOADING" && <Loader />}
                            </View>
                        }
                        ListFooterComponent={() => (
                            <View>
                                <Button variant="darker" title="Submit" onPress={() => handleSubmit()} style={{ width: "95%", marginHorizontal: scaleSM(10) }} />
                                <Footer />
                            </View>
                        )}
                    />
                </View>

                {/* </View> */}
                {/* </ScrollView> */}
                {/* </Card> */}
            </View>
            {/* <View> */}
            {/* </View> */}
        </View>
    )
}

const styles = StyleSheet.create({
    images: {
        width: 50,
        height: 50,
        borderRadius: 16,
        marginRight: 10
    },
    rowContainer: {
        minHeight: 70,
        borderColor: 'black',
        // borderWidth: 1,
        flexDirection: 'row',
        borderRadius: 5,
        marginBottom: 20,
        marginHorizontal: scaleSM(10),
        alignItems: 'center'
    },
    contentContainer: {
        flexDirection: "row",
        width: '80%',
        justifyContent: 'space-between'
    },
    checkbox: {
        alignItems: 'center'
    },
    bttn: {
        flex: 1,
    }
})

export default AddEditNotification