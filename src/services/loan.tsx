import { responseWrapper } from "../utility/helpers"
import axiosWrapper from "./axiosWrapper"

export const addLoan = async (apiData: any, token?: string) => {
    try {
        
        const addLoanUrl = 'loan/add'
        const response = await axiosWrapper(token as string).post(addLoanUrl, apiData)
        return responseWrapper(response, "AddLoan")
        
    } catch (error) {
        throw error
    }
}