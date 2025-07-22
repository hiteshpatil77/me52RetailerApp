import { Alert, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { boxShadow, btn, buttonRow, labelStyle, normalCard, root, width } from "../styles/styles"
import Forms from "../components/Forms"
import { useCallback, useEffect, useRef, useState } from "react"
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
import { addNotificationService } from "../services/notificattions"
import Overlay from "../components/Overlat"
import { SCREENS } from "../navigation/AppNavigator"
import Footer from "../components/Footer"
import { scaleSM, verticalScaleSM } from "../utility/helpers"

type STATUS = "SUCCESS" | "LOADING" | "ERROR" | "API_LOADING"

const AddNotification = ({route, navigation}: {route: any, navigation: NavigationProp<any>}) => {
    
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
            "key": "dateTime",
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
    const [notification, setNotification] = useState(
        addNotificationFormTitleDescription
    )
    
    const [errors, setErrors] = useState({})
    const [showSelectedList, setShowSelectedList] = useState("select_more")
    const [status, setStatus] = useState<STATUS>("SUCCESS")
    const [usersList, setUsersList] = useState<Record<string, any>>({
        uList: [],
        selectedUserList: []
    })
    const [listData, setListData] = useState({
        pageno: 1,
        pagesize: 10,
        sort: "name",
        sortDirection: -1,
        search: ""
    })
    const { colors } = useTheme()
    const { users } = useAuth()
    
    useFocusEffect(useCallback(() => {
        loadUsers()
        
        return () => {
            setNotification(addNotificationFormTitleDescription)
            setListData({
                pageno: 1,
                pagesize: 10,
                sort: "name",
                sortDirection: -1,
                search: ""
            })
            setErrors({})
            setStatus("SUCCESS")
            setUsersList({uList: [], selectedUserList: []})
            setShowSelectedList("select_more")
        }
    }, []))
    
    // useEffect(() => {
    //     if(showSelectedList === "select_more"){
    //         loadUsers()
    //     }
        
    //     return () => {
    //         loadUsers()
    //     }
    // }, [])
    
    useEffect(() => {
        setTimeout(() => {
            loadUsers()
        }, 500)
    }, [listData.search])
    
    
    useEffect(() => {
        navigation.setOptions({
            title: 'Add Image Notification',
            headerTransparent: true,
            headerLeft: () => (
              <HeaderLeft navigation={navigation} />
            )
          })
    }, [navigation])
    
    const addNotification = async () => {
        try {
            const apiData: Record<string, any> = {}
            const apiDatakey = ["title", "description", "datetime", "recipients", "image"]
            let err = false
            for(let noti of notification){
                if(noti.required){
                    if(!noti.value){
                        setErrors((prev) => ({...prev, [noti.key]: `${noti.label} is required`}))
                        err = true
                    }else{
                        setErrors((prev) => ({...prev, [noti.key]: null}))
                    }
                }
                if(noti.component){
                    for(let notiComp of noti.component){
                        if(notiComp.required){
                            if(!notiComp.value){
                                setErrors((prev) => ({...prev, [notiComp.key]: `${notiComp.label} is required`}))
                                err = true
                            }else{
                                setErrors((prev) => ({...prev, [notiComp.key]: null}))
                            }
                        }
                        apiData[notiComp.key] =notiComp.value
                    }
                }else{
                    apiData[noti.key] = noti.value
                }
            }
            
            if(err) return
            
            if(usersList.selectedUserList && usersList.selectedUserList.length === 0 && !apiData.allUsers){
                Alert.alert("Users", "Please select one user")
                return
            }
            
            setStatus("API_LOADING")
            const recipients = usersList.selectedUserList.map((selUserList: any) => ({user: selUserList._id, device: selUserList.device.imei1}))
            
            console.log("API data before images ", apiData)
            const imagesUploaded = []
            if(apiData.images && apiData.images.length != 0){
                for(let image of apiData.images){
                    try {
                        const responseImage = await uploadCustomerProof({file: image}, users.token)
                        
                        if(responseImage && responseImage.success){
                            imagesUploaded.push(responseImage.data.secure_url)
                        }
                    } catch (error) {
                        console.log("Error while uploading image ", error)
                    }
                }
            }
            
            if(imagesUploaded.length != 0){
                apiData["image"] = imagesUploaded
                apiData["recipients"] = recipients
                const date = new Date(apiData.date * 1000)
                const time = new Date(apiData.time * 1000)
                
                apiData["datetime"] = `${date.getFullYear().toString().padStart(2, "0")}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}, ${time.getHours().toString().padStart(2, "0")}:${time.getMinutes().toString().padStart(2, "0")}:${time.getSeconds().toString().padStart(2, "0")}`
                
                for(let apiDatak in apiData){
                    if(!apiDatakey.includes(apiDatak)){
                        delete apiData[apiDatak]
                    }
                }
                
                console.log("API DATA after image upload ", apiData)
                const response = await addNotificationService(apiData, users.token)
                if(response && response.success){
                    Alert.alert("Notification", "Notification Added", [
                        {
                            text: "Ok",
                            onPress: () => {
                                navigation.navigate(SCREENS.Notification, {screen: SCREENS.ListNotification})
                            }
                        }
                    ])
                }else{
                    console.log("Notification not added ", response)
                }
                setStatus("SUCCESS")
            }else{
                Alert.alert("Image upload", "Images upload length zero")
                setStatus("ERROR")
            }
        } catch (error) {
            console.log("Error while adding notification on AddNotification screen ", error)
            setStatus("ERROR")
        }
    }
    
    const handleSubmit = () => {
        console.log("Submit notification ", notification)
        addNotification()
    }
    
    const loadUsers = async () => {
        setStatus("LOADING")
        try {
            const response = await getlistCustomers({id: users.id, pageno: listData.pageno, pagesize: listData.pagesize, sort: listData.sort, sortDirection: listData.sortDirection, search: listData.search}, users.token)
            
            let userListData = response.data
            
            if(userListData.length === 0){
                return
            }
            
            userListData = userListData.map((uList: any) => {
                const selectedUsers = usersList.selectedUserList
                if(selectedUsers && selectedUsers.length !== 0){
                    const isSelectedIndex = selectedUsers.findIndex((su: any) => su._id === uList._id)
                    if(isSelectedIndex !== -1){
                        return {...uList, check: true}
                    }
                }
                
                
                return {...uList, check: false}
            })
            
            console.log("User list data ", userListData)
            setUsersList((prev) => {
                return {...prev, uList: [...userListData]}
            })
            setStatus("SUCCESS")
        } catch (error) {
            console.log("Error in loadUsers in add notifications ", error)
            setStatus("ERROR")
        }
    }
    
    const handleUserList = async (type: string) => {
        setShowSelectedList(type)
        if(type === "select_more"){
            //Show users list
            await loadUsers()
        }else{
            setUsersList((prev) => ({...prev, uList: []}))
            //Show selected users
        }
    }
    
    const handleCheckboxSelect = (item: any) => {
        console.log("Handle checkbox select called ", item)
        if(!item.check){
            const cloneUserList = [...usersList.uList]
            const selectedUser = cloneUserList.findIndex(cl => cl._id === item._id)
            if(selectedUser != -1){
                cloneUserList[selectedUser] = {...cloneUserList[selectedUser], check: true}
            }
            
            let cloneSelectedUserList = [...usersList.selectedUserList]
            const selectedUserIdx = cloneSelectedUserList.findIndex((scl) => scl._id === item._id)
            if(selectedUserIdx === -1){
                cloneSelectedUserList = [...usersList.selectedUserList, {...item, check: true}]
            }
            setUsersList((prev) => ({...prev, uList: cloneUserList, selectedUserList: cloneSelectedUserList}))
            
        }else{
            const cloneUserList = [...usersList.uList]
            const selectedUser = cloneUserList.findIndex(cl => cl._id === item._id)
            if(selectedUser != -1){
                cloneUserList[selectedUser] = {...cloneUserList[selectedUser], check: false}
            }
            
            let cloneSelectedUserList = [...usersList.selectedUserList]
            const selectedUserIdx = cloneSelectedUserList.findIndex((scl) => scl._id === item._id)
            if(selectedUserIdx !== -1){
                cloneSelectedUserList = usersList.selectedUserList.filter((sul: any) => sul._id !== item._id)
            }
            
            setUsersList((prev) => ({...prev, uList: cloneUserList, selectedUserList: cloneSelectedUserList}))
        }
    }
    
    const onSearchChange = (input: string) => {
        setListData((prev) => ({...prev, search: input}))
    }
    
    const renderItems = ({item}: any) => {
        return (
            <View style={[styles.rowContainer]}>
                <View style={[boxShadow, {backgroundColor: "#fff", flexDirection: "row", alignItems: "center"}]}>
                    <Image source={{uri: item?.device?.loan?.photo}} alt={item.name} resizeMode="cover" style={[styles.images]} />
                    <View style={[styles.contentContainer]}>
                        <View>
                            <Text style={[{color: colors.text, fontSize: 18, fontWeight: 600}]}>{item.name}</Text>
                            <Text style={[{color: colors.text}]}>{`${item.phone_country_code.indexOf("+") != -1 ? item.phone_country_code : '+' + item.phone_country_code} ${item.phone}`}</Text>
                        </View>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => handleCheckboxSelect(item)}>
                            { item.check && <Image source={require("../assets/checkbox.png")} style={[styles.checkbox]}/> }
                            { !item.check && <Image source={require("../assets/uncheckbox.png")} style={[styles.checkbox]} />}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }
    
    return (
        <View style={[root, {marginTop: verticalScaleSM(70)}]}>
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
                        <Loader center={true}/>
                    </Overlay>}
                    <View style={[{marginHorizontal: scaleSM(15)}]}>
                        <FlatList
                            data={showSelectedList === "select_more" ? usersList['uList'] : usersList['selectedUserList']}
                            renderItem={status === "SUCCESS" && !notification.find((noti) => noti.key === "allUsers")?.value ? renderItems: null}
                            keyExtractor={(item) => item._id}
                            extraData={showSelectedList === "select_more" ? usersList['uList'] : usersList['selectedUserList']}
                            ListHeaderComponent={
                                <View>
                                    <Forms formFields={notification} formState={notification} setFormState={setNotification} errors={errors} setErrors={setErrors} colors={colors} />
                                    { !notification.find((noti) => noti.key === "allUsers")?.value && 
                                    <>
                                        <Text style={[labelStyle, {color: colors.textDarker, marginTop: 20}]}>User list</Text>
                                        <SearchInput  placeholder="Search Users..." value={listData.search} onSearchInput={(e) => onSearchChange(e)}  />
                                        <View style={[buttonRow, { marginBottom: 20}]}>
                                            <Button variant="outline_orange" onPress={() => handleUserList("select_more")} title="Select More" style={btn}/>
                                            <Button variant="outline_orange" onPress={() => handleUserList("selected")} title={`Selected`} style={styles.bttn} />
                                            {usersList.selectedUserList.length != 0 && <Text style={{color: colors.orange, backgroundColor: "#F3931454", paddingVertical: 5, paddingHorizontal: 7, borderRadius: 5, position: 'absolute', right: '2%'}}>{usersList.selectedUserList.length}</Text>}
                                        </View>
                                    </>
                                    }
                                    {status === "LOADING" && <Loader/>}
                                </View>
                            }
                            ListFooterComponent={() => (
                                <View>
                                    <Button variant="darker" title="Submit" onPress={() => handleSubmit()} style={{width: "95%", marginHorizontal: scaleSM(10)}}/>
                                    <Footer/>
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
        alignItems:'center'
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

export default AddNotification