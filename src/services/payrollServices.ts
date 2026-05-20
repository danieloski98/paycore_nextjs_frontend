/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ApiResponse } from "@/types/ApiResponse"
import http from "@/services/httpService"
import { URLS } from "./urls"
import type { Employee } from "@/types/types"

export interface CreatePayrollPayload {
    name: string
    month: number
    year: number
    employeeIds: string[]
}

export interface PayrollResponse {
    id: string
    name: string
    month: number
    year: number
    employeeIds: string[]
    createdAt: string
}

const StatusProp = {
    PENDING: "PENDING",
    PROCESSING: "PROCESSING",
    SUCCESSFULL: "SUCCESSFULL",
} as const

type Status = keyof typeof StatusProp

export interface PayrollApiResponse {
    data: PayrollItem[]
    limit: number
    page: number
    total: number
    totalPages: number
}

export interface PaginationInfo {
    limit: number
    page: number
    total: number
    totalPages: number
}

export interface PayrollItem {
    companyId: string
    id: string
    isDeleted: boolean
    month: number
    year: number
    name: string
    status: Status
    payslips: any[]
    updatedAt: string
    createdAt: string
}

export type PayrollItemStatus =
    | "PENDING"
    | "REJECTED"
    | "ACCEPTED"
    | "CANCELLED"

export interface Payslip {
    id: string
    allowances: number
    bankId: string
    basicSalary: number
    companyId: string
    createdAt: string
    deductions: number
    deletedAt: string | null
    employee: Employee
    employeeId: string
    isDeleted: boolean
    netSalary: number
    paymentDate: string | null
    payroll: {
        id: string
        name: string
        month: number
        year: number
    }
    payrollId: string
    status: Status
    tax: number
    totalDeductions: number
    totalEarnings: number
    updatedAt: string
}

export interface Pagination {
    limit: number
    page: number
    total: number
    totalPages: number
}

// API Response for payslips
export interface PayslipResponse {
    data: Payslip[]
    pagination: Pagination
}

export interface PayrollResponse {
    data: PayrollItem[]
    pagination: Pagination
}

export const createPayroll = async (
    payroll: CreatePayrollPayload
): Promise<CreatePayrollPayload> => {
    try {
        const response = await http.post<ApiResponse<CreatePayrollPayload>>(
            URLS.payroll,
            payroll
        )

        return response.data.data
    } catch (error: any) {
        console.error(
            "Payroll creation failed:",
            error.response?.data || error.message
        )
        throw error
    }
}

export const getPayroll = async () => {
    try {
        const response = await http.get<ApiResponse<PayrollApiResponse>>(
            `${URLS.payroll}/company`
        )
        const result = (await response).data
        return result
    } catch (error: any) {
        console.error("Error in Fetching Payroll")
        throw error
    }
}

// set type for the data
export const getPayrollById = async (payrollId: string) => {
    try {
        const response = await http.get(`${URLS.payroll}/${payrollId}`)
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to get payroll by id",
            error.response?.data || error.message
        )
        throw error
    }
}

export const editPayrollById = async (payrollId: string, data: any) => {
    try {
        const response = await http.patch(`${URLS.payroll}/${payrollId}`, data)
        return response.status
    } catch (error: any) {
        console.error(
            "Failed to get payroll by id",
            error.response?.data || error.message
        )
        throw error
    }
}

export const deletePayroll = async (payrollId: string) => {
    try {
        const response = await http.delete(`${URLS.payroll}/${payrollId}`)
        return response.status
    } catch (error: any) {
        console.error(
            "Failed to get payroll by id",
            error.response?.data || error.message
        )
        throw error
    }
}

export const getPayslipForPayroll = async ({ id }: { id: string }) => {
    try {
        const response = await http.get<ApiResponse<PayslipResponse>>(
            `${URLS.payroll}/${id}/payslips`
        )
        console.log(response.data)
        return response.data.data
    } catch (error: any) {
        console.error(
            "Failed to get payroll by id",
            error.response?.data || error.message
        )
        throw error
    }
}

export const getPayslipForEmployee = async ({
    employeeId,
}: {
    employeeId: string
}) => {
    try {
        const response = await http.get<ApiResponse<PayslipResponse>>(
            `${URLS.payslip}/employee/${employeeId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to get payroll by id",
            error.response?.data || error.message
        )
        throw error
    }
}

export const startPayslipProcesing = async (payrollId: string) => {
    try {
        const response = await http.patch(
            `${URLS.payroll}/${payrollId}/start-processing`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to get payroll by id",
            error.response?.data || error.message
        )
    }
}

// export const getPayslipAnalyticsForPayroll = async (payrollId: string) => {
//   const response = await http.get(`analytics/payslips/${payrollId}`);
//   return response.data
// }

// ----- Earnings & Deductions Endpoints -----
export interface AddEarningPayload {
    type: string
    amount: number
    description?: string
}

export interface AddDeductionPayload {
    type: string
    amount: number
    description?: string
}

export const addPayrollEarning = async (
    payrollId: string,
    payload: AddEarningPayload
) => {
    try {
        const response = await http.post<ApiResponse<any>>(
            `${URLS.payroll}/${payrollId}/earnings`,
            payload
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to add payroll earning",
            error.response?.data || error.message
        )
        throw error
    }
}

export const addPayrollEarningForEmployee = async (
    payrollId: string,
    employeeId: string,
    payload: AddEarningPayload
) => {
    try {
        const response = await http.post<ApiResponse<any>>(
            `${URLS.payroll}/${payrollId}/earnings/employee/${employeeId}`,
            payload
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to add payroll earning for employee",
            error.response?.data || error.message
        )
        throw error
    }
}

// Delete earning for payroll
export const deletePayrollEarningForPayroll = async (
    payrollId: string,
    earningId: string
) => {
    try {
        const response = await http.delete<ApiResponse<any>>(
            `${URLS.payroll}/${payrollId}/earnings/${earningId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to delete payroll earning",
            error.response?.data || error.message
        )
        throw error
    }
}

// Delete deduction for payroll
export const deletePayrollDeductionForPayroll = async (
    payrollId: string,
    deductionId: string
) => {
    try {
        const response = await http.delete<ApiResponse<any>>(
            `${URLS.payroll}/${payrollId}/deductions/${deductionId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to delete payroll deduction",
            error.response?.data || error.message
        )
        throw error
    }
}

// Delete earning for employee
export const deletePayrollEarnings = async (
    employeeId: string,
    earningId: string
) => {
    try {
        const response = await http.delete<ApiResponse<any>>(
            `${URLS.employee}/${employeeId}/earnings/${earningId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to delete earning",
            error.response?.data || error.message
        )
        throw error
    }
}
// Delete deductions for employee
export const deletePayrollDeductions = async (
    employeeId: string,
    deductionId: string
) => {
    try {
        const response = await http.delete<ApiResponse<any>>(
            `${URLS.employee}/${employeeId}/deductions/${deductionId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to delete deductions",
            error.response?.data || error.message
        )
        throw error
    }
}

export const addPayrollDeduction = async (
    payrollId: string,
    payload: AddDeductionPayload
) => {
    try {
        const response = await http.post<ApiResponse<any>>(
            `${URLS.payroll}/${payrollId}/deductions`,
            payload
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to add payroll deduction",
            error.response?.data || error.message
        )
        throw error
    }
}

export const addPayrollDeductionForEmployee = async (
    payrollId: string,
    employeeId: string,
    payload: AddDeductionPayload
) => {
    try {
        const response = await http.post<ApiResponse<any>>(
            `${URLS.payroll}/${payrollId}/deductions/employee/${employeeId}`,
            payload
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to add payroll deduction for employee",
            error.response?.data || error.message
        )
        throw error
    }
}

// ----- Get Earnings & Deductions -----
export interface Earning {
    id?: string
    type: string
    amount: number
    description?: string
    employeeId?: string
    payrollId?: string
    createdAt?: string
    updatedAt?: string
    isDeleted?: boolean
    deletedAt?: string | null
}

export interface EarningsResponse {
    data: Earning[]
    pagination: Pagination
}

export interface Deduction {
    id?: string
    type: string
    amount: number
    description?: string
    employeeId?: string
    payrollId?: string
    createdAt?: string
    updatedAt?: string
    isDeleted?: boolean
    deletedAt?: string | null
}

export interface DeductionResponse {
    data: Deduction[]
    pagination: Pagination
}

export const getPayrollEarnings = async (payrollId: string) => {
    try {
        const response = await http.get<ApiResponse<EarningsResponse>>(
            `${URLS.payroll}/${payrollId}/earnings`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to fetch payroll earnings",
            error.response?.data || error.message
        )
        throw error
    }
}

export const getPayrollDeductions = async (payrollId: string) => {
    try {
        const response = await http.get<ApiResponse<DeductionResponse>>(
            `${URLS.payroll}/${payrollId}/deductions`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to fetch payroll deductions",
            error.response?.data || error.message
        )
        throw error
    }
}

export const getEmployeeEarningsInPayroll = async (employeeId: string) => {
    try {
        const response = await http.get<ApiResponse<EarningsResponse>>(
            `${URLS.payroll}/earnings/employee/${employeeId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to fetch employee earnings in payroll",
            error.response?.data || error.message
        )
        throw error
    }
}

export const getEmployeeDeductionsInPayroll = async (employeeId: string) => {
    try {
        const response = await http.get<ApiResponse<DeductionResponse>>(
            `${URLS.payroll}/deductions/employee/${employeeId}`
        )
        return response.data
    } catch (error: any) {
        console.error(
            "Failed to fetch employee deductions in payroll",
            error.response?.data || error.message
        )
        throw error
    }
}
