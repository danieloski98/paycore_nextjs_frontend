import type { ApiResponse } from "@/types/ApiResponse"
import http from "./httpService"
import { URLS } from "./urls"

interface Bank {
    code: string
    name: string
}

interface BankValidate {
    account_number: string
    account_name: string
    bank_id: number
}

interface BankReceiveData {
    accountName: string
    accountNumber: string
    bankCode: string
    bankName: string
}

interface BankRecievedResponse {
    id: string
    accountName: string
    accountNumber: string
    bankCode: string
    bankName: string
    isPrimary: boolean
    isDeleted: boolean
    employeeId: string
}

interface EmployeeBanksProp {
    data: BankRecievedResponse[]
    limit: number
    page: number
    total: number
    totalPages: 1
}

export const getValidBanks = async () => {
    try {
        const response = await http.get<ApiResponse<Bank[]>>(`${URLS.bank}`)
        const result = (await response).data.data
        return result
    } catch (error: any) {
        console.error("Error in validating bank")
        throw error
    }
}

export const validateBank = async (data: {
    accountNumber: string
    bankCode: string
}) => {
    try {
        const response = await http.post<ApiResponse<BankValidate>>(
            `${URLS.bank}/validate`,
            data
        )
        const result = (await response).data
        return result
    } catch (error: any) {
        console.error("Error in validating bank")
        throw error
    }
}

export const createBankRecord = async (data: BankReceiveData) => {
    try {
        const response = await http.post<ApiResponse<BankRecievedResponse>>(
            `${URLS.bank}`,
            data
        )
        const result = (await response).data
        return result
    } catch (error: any) {
        console.error("Error in validating bank")
        throw error
    }
}

export const getEmployeeBanks = async () => {
    try {
        const response = await http.get<ApiResponse<EmployeeBanksProp>>(
            `${URLS.bank}/employee`
        )
        const result = (await response).data
        return result
    } catch (error: any) {
        console.error("Error in validating bank")
        throw error
    }
}
