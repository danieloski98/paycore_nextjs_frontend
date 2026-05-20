// import { AuthService } from '@/modules/AuthModule/Services/auth.service';
import {
    REFRESH_TOKEN_KEY,
    TOKEN_KEY,
    USER_DETAILS_KEY,
} from "@/utils/StorageKeys"
import axios, {
    AxiosInstance,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from "axios"
import { toast } from "@heroui/react"

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

let refreshAccessTokenPromise: Promise<string | null> | null = null

// const refreshAccessToken = async () => {
//   const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
//   if (!refreshToken) return null;

//   const response = await AuthService.refreshToken({ refresh: refreshToken });
//   const newAccessToken = response?.data?.access as string | undefined;
//   const newRefreshToken = response?.data?.refresh as string | undefined;

//   if (newAccessToken) {
//     await localStorage.setItem(TOKEN_KEY, newAccessToken);
//   }
//   if (newRefreshToken) {
//     await localStorage.setItem(REFRESH_TOKEN_KEY, newRefreshToken);
//   }

//   return newAccessToken || null;
// };

const clearAuthStorage = async () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(USER_DETAILS_KEY)
}

// Base configuration
const BASE_URL =
    process.env.EXPO_PUBLIC_BASE_URL || "https://staging.orbahealth.app" // Replace with your actual API URL

const httpService: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
})

// Request Interceptor: Add Auth Token to Headers
httpService.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        try {
            const token = localStorage.getItem(TOKEN_KEY)
            console.debug("[TOKEN]", token)
            console.debug("[REQUEST SENDING]...")
            console.debug("[HEADERS]", config.headers)
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`
            }
        } catch (error) {
            console.error("Error fetching auth token:", error)
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response Interceptor: Handle Global Errors
httpService.interceptors.response.use(
    (response: AxiosResponse) => {
        return response
    },
    async (error) => {
        const originalRequest = error.config as RetryConfig

        // Handle 401 Unauthorized (e.g., Token expired)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            //   try {
            //     if (!refreshAccessTokenPromise) {
            //       refreshAccessTokenPromise = refreshAccessToken().finally(() => {
            //         refreshAccessTokenPromise = null;
            //       });
            //     }

            //     const newAccessToken = await refreshAccessTokenPromise;
            //     if (!newAccessToken) {
            //       await clearAuthStorage();
            //       // router.replace('/auth/login');
            //       return Promise.reject(error);
            //     }

            //     originalRequest.headers = originalRequest.headers ?? ({} as any);
            //     originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            //     return httpService(originalRequest);
            //   } catch (refreshError) {
            //     await clearAuthStorage();
            //     router.replace('/auth/login');
            //     return Promise.reject(refreshError);
            //   }
        }

        // Standardize error message
        const errorMessage =
            JSON.stringify(error.response?.data?.detail) ||
            error.message ||
            "Something went wrong"
        console.log("Error:", error)
        // You can integrate a toast/alert service here to show error messages globally
        toast("Error", {
            description:
                typeof errorMessage === "string"
                    ? errorMessage
                    : JSON.stringify(errorMessage),
            variant: "default",
        })
        return Promise.reject({
            ...error?.response?.data,
            message: errorMessage,
        })
    }
)

export default httpService
