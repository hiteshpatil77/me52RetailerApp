import axios from "axios"
import { API_URL } from "../environment"

interface Login {
    phonenumber: string,
    password: string
}

const loginService = async ({phonenumber, password}: Login) => {
    try {
        
        const response = await axios.post(`${API_URL}user/login`, {data: {phone_number: phonenumber, password: password, type: "retailer"}})
        
        if(response && response.data.success){
            return response.data
        }else{
            console.log("Response login failed ", response.data)
            return response.data
        }
        
    } catch (error) {
        console.log("Error while login:- ", error)
        throw error
    }
}

export default loginService