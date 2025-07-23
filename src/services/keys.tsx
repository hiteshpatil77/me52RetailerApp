import { getLogoutFn } from "../context/AuthContext"
import axiosWrapper from "./axiosWrapper"

export const getkeys = async (token?: string) => {
    try {
       
        const response = await axiosWrapper(token as string).get('key/availibility')
        
        if(response && response.data && response.data.success === true){
            return response.data
        }else{
            throw {name: 'getKeys', message: response.data}
        }
        
        
    } catch (error: any) {
        if(error.response.status === 401){
            console.log("Calling logout here...")
            const logout = getLogoutFn()
            logout()
        }
        throw error
    }
}

export const keyLink = async (apiData: {user: string, keytype: string},token?:string) => {
    try {
        
        const response = await axiosWrapper(token as string).put('/key/link', {data: apiData})
        if(response && response.data && response.data.success === true){
            return response.data
        }else{
            throw {name: 'keyLink', message: response.data}
        }
        
    } catch (error: any) {
        if(error.response.status === 401){
            console.log("Calling logout here...")
            const logout = getLogoutFn()
            logout()
        }
        throw error
    }
}