import DropDownPicker, { ItemType, ValueType } from "react-native-dropdown-picker"
import { useTheme } from "../theme/ThemeProvider"
import { ActivityIndicator, StyleSheet, Text, View, ViewStyle } from "react-native"
import { useCallback, useState } from "react"
import { getkeys } from "../services/keys"
import { useAuth } from "../context/AuthContext"
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { borderRadius, boxShadow } from "../styles/styles"
import CaretDown from "../assets/caret-down.svg"
import CaretUp from "../assets/caret-up.svg"
import { fetchLedger } from "../services/ledger"
import { scaleSM } from "../utility/helpers"
interface DropdownProps {
    label?: string,
    error?: string,
    onChangeText?: (value: number) => void,
    value: ValueType | ValueType[] | null,
    options: ItemType<ValueType>[],
    multiple: true,
    style?: ViewStyle,
    listModal?: "MODAL" | "SCROLLVIEW",
    search?: boolean,
    apiDetails?: Record<string, any>,
    readonly?: boolean,
    placeholder?: string,
}

type API_STATUS = "LOADING" | "SUCCESS" | "ERROR"

const Dropdown = ({label, error, onChangeText, value, options, multiple, style, listModal, search, apiDetails, readonly, placeholder}: DropdownProps) => {
    const [open, setOpen] = useState(false)
    const [selectedValue, setSelectedValue] = useState(value)
    const [items, setItems] = useState(options)
    const [showFeatures, setShowFeatures] = useState({
      show: false,
      data: []
    })
    const [apiStatus, setApiStatus] = useState<API_STATUS>("SUCCESS")
    const {colors, theme } = useTheme()
    const { users } = useAuth()
    
    const loadKeyType = async () => {
      try {
        const response = await getkeys(users.token)
            
        const keyData = response.data
        const items = []
        for(let keyD of keyData){
          const obj = {
            value: keyD._id,
            label: `${keyD.keytype.name} (${keyD.count})`,
            key: keyD._id,
            metadata: [
               {name: 'Location Tracking', active: keyD.keytype.location_tracking},
              {name: 'SIM Tracking', active: keyD.keytype.sim_tracking},
              {name: 'EMI Notification', active: keyD.keytype.emi_notification},
              {name: 'Marketing Notification', active: keyD.keytype.marketing_notification},
               {name: 'Video Notification', active: keyD.keytype.video_notification}
            ]
          }
          items.push(obj)
        }
        setItems(items)
        setApiStatus("SUCCESS")
      } catch (error) {
        console.log("Error while loading keytypes ", error)
        setItems([{
          value: undefined,
          label: 'Error occurred',
          disabled: true
        }])
        setApiStatus("ERROR")
      }
    }
    
    const loadLedger = async () => {
      try {
        const apiData = {
          pageno: 1,
          pagesize: 10,
          sort: 'name',
          sortDirection: -1
        }
        
        const response = await fetchLedger(apiData, users.token)
        
        if(response && response.success){
          const items = []
          for(let ledger of response.data){
            items.push({
              value: ledger._id,
              label: ledger.name
            })
          }
          setItems(items)
          setApiStatus("SUCCESS")
        }else{
          setItems([{
            value: undefined,
            label: 'No Data',
            disabled: true
          }])
          setApiStatus("ERROR")
        }
        
      } catch (error) {
        console.log("Error while loading ledger ", error)
        setItems([{
          value: undefined,
          label: 'Error occurred',
          disabled: true
        }])
        setApiStatus("ERROR")
      }
    }
    
    const loadData = useCallback(async () => {
      //Call api and load data
      console.log("Api details are here ", apiDetails, " label ", label)
      try {
        if(apiDetails){
          setApiStatus("LOADING")
          setShowFeatures((prev) => ({...prev, show: false}))
          setItems([
            {
              label: 'Loading...',
              value: undefined,
              disabled: true,
            },
          ]);
          if(apiDetails.key){
            switch (apiDetails.key) {
              case "keyType":
                await loadKeyType()
                break;
              case "ledger":
                await loadLedger()
                break
              default:
                break;
            }
          }else{
            setTimeout(() => {
              const options = [
                { "label": "Apple Inc.", "value": "apple" },
                { "label": "Microsoft Corporation", "value": "microsoft" },
                { "label": "Amazon.com, Inc.", "value": "amazon" },
                { "label": "Alphabet Inc.", "value": "alphabet" },
                { "label": "Meta Platforms, Inc.", "value": "meta-platforms" },
                { "label": "Tesla, Inc.", "value": "tesla" },
                { "label": "Berkshire Hathaway Inc.", "value": "berkshire-hathaway" },
                { "label": "JPMorgan Chase & Co.", "value": "jpmorgan-chase" },
                { "label": "Johnson & Johnson", "value": "johnson-johnson" },
                { "label": "Visa Inc.", "value": "visa" },
                { "label": "Walmart Inc.", "value": "walmart" },
                { "label": "Samsung Electronics", "value": "samsung-electronics" },
                { "label": "Nestlé S.A.", "value": "nestle" },
                { "label": "Toyota Motor Corporation", "value": "toyota-motor" },
                { "label": "Procter & Gamble Co.", "value": "procter-gamble" },
                { "label": "NVIDIA Corporation", "value": "nvidia" },
                { "label": "Mastercard Incorporated", "value": "mastercard" },
                { "label": "Home Depot", "value": "home-depot" },
                { "label": "Pfizer Inc.", "value": "pfizer" },
                { "label": "Bank of America", "value": "bank-of-america" },
                { "label": "Global Solutions Inc.", "value": "global-solutions" },
                { "label": "Blue Networks LLC", "value": "blue-networks" },
                { "label": "Prime Holdings Corp.", "value": "prime-holdings" },
                { "label": "Next Systems Ltd.", "value": "next-systems" },
                { "label": "Bright Enterprises Inc.", "value": "bright-enterprises" },
                { "label": "Nova Technologies LLC", "value": "nova-technologies" },
                { "label": "First Capital Group", "value": "first-capital-group" },
                { "label": "Tech Labs Ltd.", "value": "tech-labs" },
                { "label": "Green Industries PLC", "value": "green-industries" },
                { "label": "Capital Ventures Inc.", "value": "capital-ventures" },
                { "label": "Future Systems Corp.", "value": "future-systems" },
                { "label": "Innovative Holdings LLC", "value": "innovative-holdings" },
                { "label": "Zenith Enterprises Ltd.", "value": "zenith-enterprises" },
                { "label": "Brightwave Group Inc.", "value": "brightwave-group" },
                { "label": "OmniTech Co.", "value": "omnitech" },
                { "label": "Skyline Networks Inc.", "value": "skyline-networks" },
                { "label": "Vertex Solutions LLC", "value": "vertex-solutions" },
                { "label": "Quantum Systems Ltd.", "value": "quantum-systems" },
                { "label": "AlphaTech Holdings", "value": "alphatech-holdings" },
                { "label": "Global Edge PLC", "value": "global-edge" },
                { "label": "Core Ventures Inc.", "value": "core-ventures" },
                { "label": "Pinnacle Group LLC", "value": "pinnacle-group" },
                { "label": "Ascend Networks Ltd.", "value": "ascend-networks" },
                { "label": "Everest Tech Inc.", "value": "everest-tech" },
                { "label": "Horizon Systems Corp.", "value": "horizon-systems" },
                { "label": "Unity Solutions Co.", "value": "unity-solutions" },
                { "label": "Lighthouse Labs LLC", "value": "lighthouse-labs" },
                { "label": "DigitalWave Inc.", "value": "digitalwave" },
                { "label": "Stratosphere Enterprises", "value": "stratosphere-enterprises" }
              ]        
              setItems(options)
              setApiStatus("SUCCESS")
              //Set error when API fails
            }, 2000)
            
          }
        }else{
          setItems(options)
        }
      } catch (error) {
        console.log("Error while calling dropdown API ", error)
        setItems([{
          value: undefined,
          label: 'Error occurred',
          disabled: true
        }])
        setApiStatus("ERROR")
      }
    }, [])
    
    const handleOnChange = (value: any) => {
      onChangeText?.(value as any)
      if(apiDetails?.key && apiDetails?.key === 'keyType'){
        const findItem = items.find((val) => val.value === value)
        console.log("Found item here ", findItem)
        if(findItem){
          setShowFeatures((prev) => ({...prev, show: true, data: (findItem as any).metadata}))
        }else{
          setShowFeatures((prev) => ({...prev, show: false, data: []}))
        }
      }else{
        setShowFeatures((prev) => ({...prev, show: false, data: []}))
      }
    }
    
    // console.log("Show features ", showFeatures)
    
    return (
        <View style={[style, styles.container]}>
            {label && <Text style={[styles.label, {color: colors.text}]}>{label}</Text>}
            <DropDownPicker
               items={items}
               setItems={setItems} 
               value={selectedValue as any}
               placeholder={placeholder}
               placeholderStyle={{color: colors.textDarker}}
               open={open}
               setOpen={setOpen}
               setValue={setSelectedValue}
               zIndex={3001}
               zIndexInverse={1000}
               multiple={multiple}
               listMode={listModal ?? "SCROLLVIEW"}
               searchable={search}
               searchPlaceholder={`Search ${placeholder}`}
               onChangeValue={(e) => {
                if(e != value) handleOnChange(e)
                }}
               onOpen={loadData}
               disabled={readonly}
               ArrowDownIconComponent={() => (
                  <CaretDown/>
               )}
               ArrowUpIconComponent={() => (
                <CaretUp/>
               )}
               arrowIconContainerStyle={{
                marginRight: 20,
               }}
                modalProps={{
                  animationType: 'slide',
                  presentationStyle: 'pageSheet'
                }}
                modalContentContainerStyle={{
                  backgroundColor: "#fff",
                  borderWidth: 0,
                  marginHorizontal: scaleSM(20),
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  flexGrow: 1,
                  overflow: "hidden"
                }}
                searchContainerStyle={[{borderBottomWidth: 0, marginTop: scaleSM(15), padding: 0}]}
                searchTextInputStyle={[boxShadow, {borderWidth: 0, backgroundColor: "#fff", paddingHorizontal: scaleSM(15), paddingVertical: scaleSM(5), marginHorizontal: scaleSM(5)}]}
               ActivityIndicatorComponent={() => <ActivityIndicator size={36}/>}
               style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                // borderColor: error ? colors.error : colors.border,
                // shadowColor: theme === 'dark' ? colors.primary : undefined,
                borderWidth: 0,
                height: 51,
                // marginBottom: 10,
                // zIndex: 3000
              }, boxShadow, borderRadius]}
              dropDownContainerStyle={[{position: 'relative', top: 0, maxHeight: 200}]}
            />
            { (showFeatures.show && showFeatures.data) &&  (
              showFeatures.data?.map((d: any) => {
                return (
                  <View key={d.name}>
                    <Text style={[{color: colors.text}]}><Icon name={d.active ? "checkbox-marked" : "close"} size={30} color={d.active ? colors.primary : colors.text} /> {d.name}</Text>
                  </View>
                )
              })
            )}
            {error && <Text style={[{color: colors.error}]}>{error}</Text>}
        </View>
    )
}

const styles = StyleSheet.create({
    label: {
        marginBottom: 6,
        fontWeight: '600',
        fontSize: 15,
      },
      container: {
        zIndex: 3000,
        overflow: 'visible',
        position: 'relative'
      }
})

export default Dropdown