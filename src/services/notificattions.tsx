import { getLogoutFn } from "../context/AuthContext"
import axiosWrapper from "./axiosWrapper"

export const addNotificationService = async (apiData: any, token?: string) => {
    try {

        const addUrl = "schedulednotification/add"
        const response = await axiosWrapper(token as any).post(addUrl, { data: apiData })

        if (response && response.data && response.data.success) {
            return response.data
        } else {
            throw { name: "AddNotification", message: response.data }
        }

    } catch (error: any) {
        if (error.response.status === 401) {
            console.log("Calling logout here...")
            const logout = getLogoutFn()
            logout()
        }
        throw error
    }
}

export const getNotifications = async (apiData: any, token?: string, applyf?: any) => {
    try {

        console.log("getNotifications apiData");
        console.log(apiData);

        let listUrl = `schedulednotification/filteredList?pageno=${apiData.pageno}&pagesize=${apiData.pagesize}&sort=${apiData.sort}&sortdirection=${apiData.sortDirection}`

        if (apiData.search) {
            listUrl = `${listUrl}&search=${apiData.search}`
        }

        if (apiData.status) {
            listUrl = `${listUrl}&status=${apiData.status}`
        }

        const response = await axiosWrapper(token as string).get(listUrl)

        if (response && response.data && response.data.success) {
            return response.data
        } else {
            throw { name: "ListNotification", message: response.data }
        }

    } catch (error: any) {
        if (error.response.status === 401) {
            console.log("Calling logout here...")
            const logout = getLogoutFn()
            logout()
        }
        throw error
    }
}