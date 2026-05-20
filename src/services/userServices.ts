import http from "./httpService"
import { URLS } from "./urls"

type UpdateUserInfo = {
    firstName: string
    lastName: string
    email: string
    picture?: string
}

export const uploadUserDP = async (file: File) => {
    if (!file) {
        throw new Error("No file selected")
    }

    // Validate file is an image and within size limits (5MB)
    if (!file.type || !file.type.startsWith("image/")) {
        throw new Error(
            "Please select a valid image file (JPEG, PNG, GIF, etc.)"
        )
    }
    if (file.size > 5 * 1024 * 1024) {
        throw new Error("Image must be smaller than 5MB")
    }

    try {
        const formData = new FormData()
        // Backend expects an array field named 'files' (multer.array('files'))
        // Even for single uploads, send one entry under 'files'
        formData.append("files", file, file.name)

        const response = await http.post(`${URLS.upload}/single`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
            onUploadProgress: (progressEvent) => {
                const total = progressEvent.total ?? 1
                const percent = Math.round((progressEvent.loaded * 100) / total)
                console.log(`📈 Upload Progress: ${percent}%`)
            },
        })

        return response
    } catch (err: any) {
        const message = err?.data?.message || err?.message || "Upload failed"
        console.error("❌ Image upload failed:", message)
        throw new Error(message)
    }
}

export const updateCompanyUser = async (
    userId: string,
    data: UpdateUserInfo
) => {
    try {
        const response = await http.patch(
            `${URLS.company_user}/${userId}`,
            data
        )

        return response.data
    } catch (error: any) {
        console.error("User update failed:", error)
        throw error
    }
}

export const updateCompanyEmployee = async (
    userId: string,
    data: UpdateUserInfo
) => {
    try {
        const response = await http.patch(`${URLS.employee}/${userId}`, data)

        return response.data
    } catch (error: any) {
        console.error("User update failed:", error)
        throw error
    }
}

export const deleteUserDP = () => {}
