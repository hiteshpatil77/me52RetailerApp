import axios from "axios"
import { API_URL } from "../environment"
import Toast from "react-native-toast-message"
import { onError } from "../utility/Toaster"

interface Login {
    phonenumber: string,
    countryCode: string,
    password: string
}

const loginService = async ({ phonenumber, countryCode, password }: Login) => {
    try {

        console.log({ phone: phonenumber, phone_country_code: countryCode, password: password, type: "retailer" });

        const response = await axios.post(`${API_URL}user/login`,
            { data: { phone: phonenumber, phone_country_code: countryCode, password: password, type: "retailer" } })

        if (response && response.data.success) {
            return response.data
        } else {
            console.log("Response login failed ", response.data)
            return response.data
        }

    } catch (error: any) {
        console.log("Error while login:- ")
        console.log(error)
        const message = error.response?.data?.message || "Something when wrong"
        onError("Login", message)
        throw error
    }
}

export default loginService