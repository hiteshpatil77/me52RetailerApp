import axios from "axios"
import { API_URL } from "../environment"

interface Login {
    email: string,
    password: string
}

const loginService = async ({email, password}: Login) => {
    try {
        
        const response = await axios.post(`${API_URL}user/login`, {data: {email: email, password: password, type: "retailer"}})
        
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