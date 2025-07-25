import { getLogoutFn } from "../context/AuthContext"
import axiosWrapper from "./axiosWrapper"

export const addNotificationService = async (apiData: any, token?: string) => {
    try {

        const addUrl = "schedulednotification/add"
        const response = await axiosWrapper(token as any).post(addUrl, { data: apiData })
        console.log("addNotificationService");
        console.log({ addUrl, apiData });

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

export const updateNotificationService = async (apiData: any, token?: string) => {
    try {

        const addUrl = "schedulednotification/update"
        const response = await axiosWrapper(token as any).put(addUrl, { data: apiData })

        console.log("updateNotificationService");
        console.log({ addUrl, apiData });

        if (response && response.data && response.data.success) {
            return response.data
        } else {
            throw { name: "UpdateNotificationService", message: response.data }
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

        if (apiData.filter_image_notification) {
            listUrl = `${listUrl}&filter_image_notification=${apiData.filter_image_notification}`
        }

        if (apiData.filter_video_notification) {
            listUrl = `${listUrl}&filter_video_notification=${apiData.filter_video_notification}`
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

export const getNotificationById = async (id: string, token?: string) => {
    try {

        let getByIdUrl = `schedulednotification/${id}`
        console.log("get schedulednotification by Id ", getByIdUrl)

        const response = await axiosWrapper(token as string).get(getByIdUrl)

        if (response && response.data && response.data.success == true) {
            return response.data
        } else {
            throw { name: 'getNotificationById', messgae: response.data }
        }

    } catch (error: any) {
        if (error.response.status === 401) {
            console.log("Calling logout here...")
            const logout = getLogoutFn()
            logout()
        }
        console.log(error.response);
        throw error
    }
}