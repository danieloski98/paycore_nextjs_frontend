import http from "./httpService"
import { URLS } from "./urls"

// Optional: shape your Notification type when backend schema is known
export const getEmployeeNotifications = async (employeeId: string) => {
    try {
        const response = await http.get(
            `${URLS.notifications}/employee/${employeeId}`
        )
        return response.data
    } catch (error: any) {
        console.error("Failed to fetch employee notifications:", error)
        throw error
    }
}

export const getCompanyNotifications = async (companyId: string) => {
    try {
        // Use query params to match backend conventions and avoid path issues
        const response = await http.get(
            `${URLS.notifications}/company/${companyId}`
        )
        return response.data
    } catch (error: any) {
        console.error("Failed to fetch company notifications:", error)
        throw error
    }
}

export const getEmployeeUnreadCount = async (employeeId: string) => {
    try {
        const response = await http.get(
            `${URLS.notifications}/employee/${employeeId}/unread/count`
        )
        return response.data
    } catch (error: any) {
        console.error("Failed to fetch employee unread count:", error)
        throw error
    }
}

export const getCompanyUnreadCount = async (companyId: string) => {
    try {
        const response = await http.get(
            `${URLS.notifications}/company/${companyId}/unread/count`
        )
        return response.data
    } catch (error: any) {
        console.error("Failed to fetch company unread count:", error)
        throw error
    }
}
