import type { ApiResponse } from "@/types/ApiResponse"
import http from "./httpService"
import type { Employee } from "@/types/types"

export type LeaveStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED"
export type LeaveType =
    | "SICK "
    | "VACATION"
    | "PERSONAL"
    | "MATERNITY"
    | "PATERNITY"
    | "BEREAVEMENT"
    | "OTHER"

export interface LeaveRequest {
    leaveType: string
    startDate: Date
    endDate: Date
    description: string
}

export interface LeaveRequestType {
    id: string
    employeeId: string
    companyId: string
    Status: LeaveStatus
    type: LeaveType
    employee: Employee
    description: string
    startDate: string
    endDate: string
    totalDays: number
    isDeleted: boolean
    createdAt: string
    deletedAt: string | null
}

export interface LeaveResponseType {
    data: LeaveRequestType[]
}

export const requestLeave = async (payload: LeaveRequest) => {
    const response = await http.post("/leave", payload)
    return response.data
}

export const getCompanyRequestLeave = async () => {
    const response =
        await http.get<ApiResponse<LeaveResponseType>>(`/leave/company`)
    return response.data
}

export const getEmployeeRequestLeave = async ({
    employeeId,
}: {
    employeeId: string
}) => {
    const response = await http.get<ApiResponse<LeaveResponseType>>(
        `/leave/employee/${employeeId}`
    )
    return response.data
}

export const getLeaveById = async ({ id }: { id: string }) => {
    const response = await http.get<ApiResponse<LeaveRequestType>>(
        `/leave/${id}`
    )
    return response.data
}

export const updateLeaveStatus = async ({
    id,
    status,
}: {
    id: string
    status: string
}) => {
    // Send JSON payload with a status field, not a raw string
    const response = await http.patch(`/leave/${id}/status`, { status })
    return response.data
}

// Analytics for leave
export interface LeaveAnalyticsProps {
    approvedLeaveRequests: number
    pendingLeaveRequests: number
    rejectedLeaveRequests: number
    totalLeaveRequests: number
}

export interface DashboardAnalyticsProps {
    bankAccount: null
    netPay: {
        salary: number
    }
    totalLeaveRequests: number
    totalPaidPayslip: number
}

export const getLeaveAnalyticsForCompany = async (companyId: string) => {
    const response = await http.get<ApiResponse<LeaveAnalyticsProps>>(
        `/analytics/leave/${companyId}`
    )

    return response.data
}

export const getLeaveAnalyticsForEmployee = async (employeeId: string) => {
    const response = await http.get(`/analytics/leave/employee/${employeeId}`)
    return response.data
}

export const getDashboardAnalyticsForEmployee = async (employeeId: string) => {
    const response = await http.get<ApiResponse<DashboardAnalyticsProps>>(
        `/analytics/dashboard/employee/${employeeId}`
    )
    return response.data
}
