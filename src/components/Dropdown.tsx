import DropDownPicker, { ItemType, ValueType } from "react-native-dropdown-picker"
import { useTheme } from "../theme/ThemeProvider"
import { ActivityIndicator, StyleSheet, Text, View, ViewStyle } from "react-native"
import { useCallback, useState } from "react"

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
    apiDetails?: Record<string, any>
}

type API_STATUS = "LOADING" | "SUCCESS" | "ERROR"

const Dropdown = ({label, error, onChangeText, value, options, multiple, style, listModal, search, apiDetails}: DropdownProps) => {
    const [open, setOpen] = useState(false)
    const [selectedValue, setSelectedValue] = useState(value)
    const [items, setItems] = useState(options)
    const [apiStatus, setApiStatus] = useState<API_STATUS>("SUCCESS")
    const {colors, theme } = useTheme()
    
    const loadData = useCallback(() => {
      //Call api and load data
      setApiStatus("LOADING")
      setItems([
        {
          label: 'Loading...',
          value: undefined,
          disabled: true,
        },
      ]);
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
    }, [])
    
    
    return (
        <View style={[style, styles.container]}>
            {label && <Text style={[styles.label, {color: colors.text}]}>{label}</Text>}
            <DropDownPicker
               items={items}
               setItems={setItems} 
               value={selectedValue as any}
               placeholder={`Select ${label}`}
               open={open}
               setOpen={setOpen}
               setValue={setSelectedValue}
               zIndex={3000}
               zIndexInverse={1000}
               multiple={multiple}
               listMode={listModal ?? "DEFAULT"}
               searchable={search}
               searchPlaceholder={`Search ${label}`}
               onChangeValue={(e) => onChangeText?.(e as any)}
               onOpen={loadData}
               ActivityIndicatorComponent={() => <ActivityIndicator size={36}/>}
               style={[{
                backgroundColor: theme == 'dark' ? '#232323' : '#FFF',
                borderColor: error ? colors.error : colors.border,
                shadowColor: theme === 'dark' ? colors.primary : undefined,
                borderWidth: 1.5,
                marginBottom: 10
              }]}
            />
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
        zIndex: 3000
      }
})

export default Dropdown