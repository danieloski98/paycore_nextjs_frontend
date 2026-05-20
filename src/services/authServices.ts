import http from "./httpService"
import { URLS } from "./urls"

export interface ChangePasswordDto {
    userId: string
    newPassword: string
    type: string
}

export interface EmployeeChangePasswordDto {
    password: string
    confirmPassword: string
}

export interface ChangePasswordResponse {
    message: string
    success: boolean
}

export const changePassword = async (data: ChangePasswordDto) => {
    try {
        const response = await http.post("user-auth/change-password", data)
        return response.data
    } catch (error) {
        return error
    }
}

export const employeeChangePassword = async ({
    id,
    data,
}: {
    id: string
    data: EmployeeChangePasswordDto
}) => {
    try {
        const response = await http.post(
            `${URLS.employee}/${id}/password`,
            data
        )
        return response.data
    } catch (error) {
        return error
    }
}
