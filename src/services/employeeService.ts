import type { ApiResponse } from "@/types/ApiResponse"
import type { Employee, EmployeeResponse, EmployeeType } from "@/types/types"
import http from "./httpService"
import { URLS } from "./urls"

interface GetEmployeesParams {
    companyId: string
    page?: number
    limit?: number
}

export async function createEmployee(
    data: any
): Promise<ApiResponse<EmployeeType>> {
    const response = await http.post<ApiResponse<EmployeeType>>(
        URLS.employee,
        data
    )
    return response.data
}

export async function uploadEmployees(data: {
    employees: EmployeeType[]
}): Promise<ApiResponse<any>> {
    try {
        const response = await http.post<ApiResponse<any>>(
            `${URLS.employee}/bulk`,
            data
        )
        return response.data
    } catch (error) {
        console.error("Upload error in service:", error)
        throw error
    }
}

export const getEmployees = async ({
    companyId,
    page = 1,
    limit = 10,
}: GetEmployeesParams): Promise<ApiResponse<EmployeeResponse>> => {
    const response = await http.get<ApiResponse<EmployeeResponse>>(
        `${URLS.employee}/company/all`,
        {
            params: { companyId, page, limit },
        }
    )
    return response.data
}

export const getEmployeesLastThreeMonths = async ({
    companyId,
}: {
    companyId: string
}) => {
    try {
        const response = await http.get(URLS.employee, {
            params: { companyId },
        })

        const allEmployees: Employee[] =
            (await response.data.data) || response.data
        // Calculate date 3 months ago
        const threeMonthsAgo = new Date()
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)

        const recentEmployees = allEmployees.filter((employee: any) => {
            const createdAt = new Date(employee.createdAt)
            return createdAt >= threeMonthsAgo
        })

        return recentEmployees.length
    } catch (error) {
        console.error(
            "❌ Failed to get employees for last three months:",
            error
        )
        throw error
    }
}

export const updateEmployee = async (
    employeeId: string,
    companyId: string,
    data: any
) => {
    console.log("🔄 Updating employee:", data)

    try {
        const response = await http.patch(
            `${URLS.employee}/${employeeId}?companyId=${companyId}`,
            data
        )

        // Handle 204 No Content
        if (response.status === 204 || !response.data) {
            console.log("✅ Update successful (204 No Content)")
            // Return a success response since the update worked
            return {
                success: true,
                message: "Employee updated successfully",
                data: null as any, // Or whatever your ApiResponse expects
            }
        }

        return response.data
    } catch (error: any) {
        console.error("❌ Update failed:", error)
        throw error
    }
}

export const deleteEmployee = async (employeeId: string) => {
    try {
        const response = await http.delete<ApiResponse<any>>(
            `${URLS.employee}/${employeeId}`
        )
        return response.data
    } catch (error: any) {
        console.error("❌ Unable to delete:", error)
        throw error
    }
}
