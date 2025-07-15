import { TextStyle, ViewStyle } from "react-native";

export const root: ViewStyle = {
    flex: 1
}

export const normalCard: ViewStyle = {
    marginTop: 5,
    marginBottom: 5,
    marginLeft: 5,
    marginRight: 5,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0, 
}

export const labelStyle: ViewStyle | TextStyle = {
    marginBottom: 6,
    fontWeight: '600',
    fontSize: 15,
}