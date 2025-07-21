import { responseWrapper } from "../utility/helpers"
import axiosWrapper from "./axiosWrapper"

interface listCustomerI {
    id?: string,
    pagesize: number,
    pageno: number,
    sort: string,
    sortDirection: number,
    search?: string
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

export const getlistCustomers = async (apiData: listCustomerI, token?: string, filter?: any) => {
    try {
        let listUrl = `user/list?pageno=${apiData.pageno}&pagesize=${apiData.pagesize}&sort=${apiData.sort}&sortdirection=${apiData.sortDirection}`
        if(apiData.search){
            listUrl += `${listUrl}&search=${apiData.search}`
        }
        
        if(filter){
            if(filter.active){
                listUrl += `${listUrl}&is_active=${filter.active}`
            }
            
            if(filter.inactive){
                listUrl += `${listUrl}&is_active=false`
            }
            
            if(filter.locked){
                listUrl += `${listUrl}&is_blocked=true`
            }
            
            if(filter.unlocked){
                listUrl += `${listUrl}&is_blocked=false`
            }
        }
        
        
        console.log("List url is here ", listUrl)
        
        const response = await axiosWrapper(token as string).get(listUrl)
        
        if(response && response.data){
            return response.data
        }else{
            throw {name: "ListCustomers", message: response.data}
        }
        
    } catch (error) {
        throw error
    }
}

export const uploadCustomerProof = async (apiData:uploadFileI, token?: string) => {
    try {
        
        const uploadUrl = 'user/image'
        const response = await axiosWrapper(token as string).fileUpload(uploadUrl, apiData)
        
        if(response && response.data && response.data.success == true){
            return response.data
        }else{
            throw {name: 'UploadCustomerProof', message: response.data}
        }
        
    } catch (error) {
        console.log("Error while uploading image ", error)
        throw error
    }
}

export const addCustomer = async (apiData: any, token?: string) => {
    try {
        const addUrl = 'user/add'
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