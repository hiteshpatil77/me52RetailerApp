import { responseWrapper } from "../utility/helpers"
import axiosWrapper from "./axiosWrapper"

export const addDevice = async (apiData: any, token?: string) => {
    try {
        const addDeviceUrl = 'device/add'
        const response = await axiosWrapper(token as string).post(addDeviceUrl, apiData)
        return responseWrapper(response, "AddDevice")
    } catch (error) {
        throw error
    }
}