import axios, { AxiosRequestConfig } from "axios"
import { API_URL } from "../environment"


interface fileUploadI {
    file: File
}

const axiosWrapper = (token: string) => {
    const config = {
        "Authorization": token
    }
    
    const get = (url: string, options?: any) => {
        try {
            options = {
                ...options,
                ...config
            }
            console.log("options is here ", options, " url is here ", url)
            return axios.get(`${API_URL}${url}`, {
                headers: options
            })
        } catch (error) {
            throw error
        }
    }
    
    const post = (url: string, data: any, options?: any) => {
        try {
            
            options = {
                ...options,
                ...config
            } 
            return axios.post(`${API_URL}${url}`, data, {
                headers: options
            })
        } catch (error) {
            throw error
        }
    }
    
    const put = (url: string, data: any, options?: any) => {
        try {
            
            options = {
                ...options,
                ...config
            } 
            return axios.put(`${API_URL}${url}`, data, {
                headers: options
            })
        } catch (error) {
            throw error
        }
    }
    
    const deleteAxios = (url: string, options?: any) => {
        try {
            
            options = {
                ...options,
                ...config
            } 
            return axios.delete(`${API_URL}${url}`, {
                headers: options
            })
        } catch (error) {
            throw error
        }
    }
    
    const fileUpload = (url: string, data: any, options?: any) => {
        try {
            
            const formData = new FormData()
            formData.append('file', {
                uri: data.file.uri,
                type: data.file.type,
                name:data.file.fileName
            })
            formData.append('filename', (data.file as any).fileName)
            
            console.log("Form data is here ", formData)
            
            options = {
                ...options,
                ...config,
                'Content-Type': 'multipart/form-data'
            } 
            return axios.post(`${API_URL}${url}`, formData, {
                headers: options
            })
        } catch (error) {
            throw error
        }
    }
    
    
    return {
        get,
        post,
        fileUpload,
        put,
        deleteAxios
    }
    
}

export default axiosWrapper

