import { responseWrapper } from "../utility/helpers"
import axiosWrapper from "./axiosWrapper"

interface listCustomerI {
    id?: string,
    pagesize: number,
    pageno: number,
    sort: string,
    sortDirection: number
}

interface uploadFileI {
    file: File
}

export const getlistCustomer = async (apiData: listCustomerI, token?: string) => {
    try { 
        const listUrl = `user/filteredList?parent=${apiData.id}&pageno=${apiData.pageno}&pagesize=${apiData.pagesize}&sort=${apiData.sort}&sortdirection=${apiData.sortDirection}`
        const response = await axiosWrapper(token as string).get(listUrl)
        
        if(response && response.data && response.data.success == true){
            return response.data
        }else{
            throw {name: 'listCustomer', messgae: response.data}
        }
    } catch (error) {
        throw error
    }
}

export const uploadCustomerProof = async (apiData:uploadFileI, token?: string) => {
    try {
        
        const uploadUrl = '/user/image'
        const response = await axiosWrapper(token as string).fileUpload(uploadUrl, apiData)
        
        if(response && response.data && response.data.success == true){
            return response.data
        }else{
            throw {name: 'UploadCustomerProof', message: response.data}
        }
        
    } catch (error) {
        throw error
    }
}

export const addCustomer = async (apiData: any, token?: string) => {
    try {
        const addUrl = '/user/add'
        const response = await axiosWrapper(token as string).post(addUrl, apiData)
        if(response && response.data && response.data.success){
            return response.data
        }else{
            throw {name: 'AddCustomer', message: response.data}
        }
        
    } catch (error) {
        throw error
    }
}

export const deleteCustomer = async(apiData: any, token?: string) => {
    try {
        const deleteCustomerUrl = `user/${apiData._id}`
        console.log("Calling delet customer payload ", apiData, " deleteCustomerUrl ", deleteCustomerUrl)
        const response = await axiosWrapper(token as string).deleteAxios(deleteCustomerUrl)
        console.log("Calling user called ", response.data)
        return responseWrapper(response, "DeleteCustomer")
    } catch (error) {
        console.log("Delete customer error ", error)
        throw error
    }
}

export const getCustomerDetails = async (apiData: any, token?: string) => {
    try {
        const customerDetailsUrl = `user/customer?customer=${apiData.id}`
        const response = await axiosWrapper(token as string).get(customerDetailsUrl)
        return responseWrapper(response, "GetCustomerDetails")
    } catch (error) {
        throw error
    }
}