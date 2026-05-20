import type { EmployeeType } from "@/types/types"
import type { PayrollItemStatus } from "@/services/payrollServices"
import { format, parseISO, parse, isValid } from "date-fns"

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const getEmployeeFullname = (
    employee?: Pick<EmployeeType, "firstName" | "lastName"> | null
) => {
    if (!employee) return ""
    const first = employee.firstName ?? ""
    const last = employee.lastName ?? ""
    const full = `${first} ${last}`.trim()
    return full
}

export const formatToNaira = (amount: number | string): string => {
    if (!amount) return "₦0.00"

    // Ensure it's a number
    const numericAmount =
        typeof amount === "string" ? parseFloat(amount) : amount

    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        minimumFractionDigits: 2,
    }).format(numericAmount)
}

export const readFileAsArrayBuffer = (file: File): Promise<ArrayBuffer> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (e) => resolve(e.target?.result as ArrayBuffer)
        reader.onerror = () => reject(new Error("Failed to read file"))
        reader.readAsArrayBuffer(file)
    })
}

// Updated validation function with correct field names
export const validateAndTransformEmployeeData = (
    data: any[]
): {
    isValid: boolean
    errors: string[]
    transformedData: EmployeeType[]
} => {
    const errors: string[] = []
    const transformedData: EmployeeType[] = []

    if (!data || data.length === 0) {
        console.error("No data provided for validation")
        return {
            isValid: false,
            errors: ["File contains no data"],
            transformedData: [],
        }
    }

    data.forEach((item, index) => {
        const rowErrors: string[] = []
        const transformedItem: any = {}

        // console.log(`Validating row ${index}:`, item);

        // Validate firstName
        if (!item.firstName || item.firstName.toString().trim() === "") {
            rowErrors.push(`firstName is required`)
            // console.log(`Row ${index}: Missing firstName`);
        } else {
            transformedItem.firstName = item.firstName.toString().trim()
        }

        // Validate lastName
        if (!item.lastName || item.lastName.toString().trim() === "") {
            rowErrors.push(`lastName is required`)
            // console.log(`Row ${index}: Missing lastName`);
        } else {
            transformedItem.lastName = item.lastName.toString().trim()
        }

        // Validate email
        if (!item.email || item.email.toString().trim() === "") {
            rowErrors.push(`Email is required`)
            // console.log(`Row ${index}: Missing email`);
        } else {
            const email = item.email.toString().trim().toLowerCase()
            if (!/\S+@\S+\.\S+/.test(email)) {
                rowErrors.push(`Invalid email format`)
                // console.log(`Row ${index}: Invalid email format - ${email}`);
            } else {
                transformedItem.email = email
            }
        }

        // Validate phone
        if (!item.phone || item.phone.toString().trim() === "") {
            rowErrors.push(`Phone is required`)
            // console.log(`Row ${index}: Missing phone`);
        } else {
            transformedItem.phone = item.phone.toString().trim()
        }

        // Validate position
        if (!item.position || item.position.toString().trim() === "") {
            rowErrors.push(`Position is required`)
            // console.log(`Row ${index}: Missing position`);
        } else {
            transformedItem.position = item.position.toString().trim()
        }

        // Validate department
        if (!item.department || item.department.toString().trim() === "") {
            rowErrors.push(`Department is required`)
            // console.log(`Row ${index}: Missing department`);
        } else {
            transformedItem.department = item.department.toString().trim()
        }

        // Validate and transform salary
        if (
            item.salary === undefined ||
            item.salary === null ||
            item.salary === ""
        ) {
            rowErrors.push(`Salary is required`)
            // console.log(`Row ${index}: Missing salary`);
        } else {
            // Convert salary to number, handling commas, decimals, and currency symbols
            const salaryStr = item.salary.toString().trim()

            // Remove currency symbols, commas, and extra spaces
            const cleanSalary = salaryStr
                .replace(/[$,€£¥\s]/g, "") // Remove common currency symbols and spaces
                .replace(/,/g, "") // Remove commas (thousand separators)

            const salaryNumber = parseFloat(cleanSalary)

            if (isNaN(salaryNumber)) {
                rowErrors.push(`Salary must be a valid number`)
                // console.log(`Row ${index}: Invalid salary - ${salaryStr}`);
            } else if (salaryNumber < 0) {
                rowErrors.push(`Salary must be positive`)
                // console.log(`Row ${index}: Negative salary - ${salaryNumber}`);
            } else if (salaryNumber > 10000000) {
                // Optional: set a reasonable maximum
                rowErrors.push(`Salary seems too high`)
                // console.log(`Row ${index}: Salary too high - ${salaryNumber}`);
            } else {
                transformedItem.salary = salaryNumber
            }
        }

        // Validate startDate
        if (!item.startDate || item.startDate.toString().trim() === "") {
            rowErrors.push(`startDate is required`)
        } else {
            const dateStr = item.startDate.toString().trim()
            // Basic date validation - you can enhance this with more specific format checking
            if (!dateStr) {
                rowErrors.push(`startDate must be a valid date`)
            } else {
                transformedItem.startDate = dateStr
            }
        }

        if (rowErrors.length === 0) {
            transformedData.push(transformedItem)
        } else {
            errors.push(`Row ${index + 1}: ${rowErrors.join(", ")}`)
        }
    })

    return {
        isValid: errors.length === 0,
        errors,
        transformedData,
    }
}

export const formatMonthYear = (month: number, year: number): string => {
    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ]
    return `${monthNames[month]} ${year}`
}

// utils/statusColors.ts
export const getStatusColors = (status: string) => {
    const statusConfig = {
        PENDING: {
            bgColor: "#FEF3C7", // Light yellow background
            color: "#F59E0B", // Amber text color
            borderColor: "#FBBF24",
        },
        PROCESSING: {
            bgColor: "#E1EFFE", // Light blue background
            color: "#1A73E8", // Blue text color
            borderColor: "#3B82F6",
        },
        ACCEPTED: {
            bgColor: "#DCFCE7", // Light green background
            color: "#00A63E", // Green text color
            borderColor: "#22C55E",
        },
        COMPLETED: {
            bgColor: "#DCFCE7", // Light green background
            color: "#00A63E", // Green text color
            borderColor: "#22C55E",
        },
        FAILED: {
            bgColor: "#FEE2E2", // Light red background
            color: "#DC2626", // Red text color
            borderColor: "#EF4444",
        },
        PAID: {
            bgColor: "#DCFCE7", // Light green background
            color: "#00A63E", // Green text color
            borderColor: "#22C55E",
        },
        DRAFT: {
            bgColor: "#F3F4F6", // Light gray background
            color: "#6B7280", // Gray text color
            borderColor: "#9CA3AF",
        },
    }

    return (
        statusConfig[status as keyof typeof statusConfig] ||
        statusConfig.PENDING
    )
}

export const formatDays = (input: string | number) => {
    const days =
        typeof input === "string" ? parseInt(input.replace(/\D/g, "")) : input
    return `${days} day${days !== 1 ? "s" : ""}`
}

export interface StatusConfig {
    color: string
    bgColor: string
    label: string
    chakraColor?: string // For Chakra UI color scheme
}

export const getPayslipStatusConfig = (
    status: PayrollItemStatus
): StatusConfig => {
    const statusConfig: Record<PayrollItemStatus, StatusConfig> = {
        PENDING: {
            color: "#FDC700",
            bgColor: "#FEF9C2",
            label: "Pending",
            chakraColor: "yellow",
        },
        ACCEPTED: {
            color: "#00A63E",
            bgColor: "#DCFCE7",
            label: "Paid",
            chakraColor: "green",
        },
        REJECTED: {
            color: "#E7000B",
            bgColor: "#FFE2E2",
            label: "Failed",
            chakraColor: "red",
        },
        CANCELLED: {
            color: "#6B7280",
            bgColor: "#F3F4F6",
            label: "Cancelled",
            chakraColor: "gray",
        },
    }

    return statusConfig[status]
}

export const leaveStatusConfig = {
    PENDING: {
        bgColor: "#FEF9C2",
        color: "#FDC700",
        label: "pending",
    },
    ACCEPTED: {
        bgColor: "#DCFCE7",
        color: "#00A63E",
        label: "approved",
    },
    REJECTED: {
        bgColor: "#FFE2E2",
        color: "#E7000B",
        label: "rejected",
    },
    CANCELLED: {
        bgColor: "#F3F4F6",
        color: "#6B7280",
        label: "cancelled",
    },
} as const

export const statusColorConfig = {
    PENDING: {
        bgColor: "#FEF9C2",
        color: "#FDC700",
        label: "pending",
    },
    PAID: {
        bgColor: "#DCFCE7",
        color: "#00A63E",
        label: "approved",
    },
    FAILED: {
        bgColor: "#FFE2E2",
        color: "#E7000B",
        label: "rejected",
    },
} as const

// Helper to get leave status styling by status label (case-insensitive)
export const getLeaveStatusStyle = (status: string) => {
    const normalized = status?.toUpperCase() as keyof typeof leaveStatusConfig
    const config = leaveStatusConfig[normalized] ?? leaveStatusConfig.PENDING
    return { bgColor: config.bgColor, color: config.color }
}

export const getStatusColorStyle = (status: string) => {
    const normalized = status?.toUpperCase() as keyof typeof statusColorConfig
    const config = statusColorConfig[normalized] ?? statusColorConfig.PENDING
    return { bgColor: config.bgColor, color: config.color }
}

export const formatDateRange = (startDate: string, endDate: string): string => {
    return `${formatDate(startDate)}\n${formatDate(endDate)}`
}
// Inline variant: "Start to End" on one line
export const formatDateRangeInline = (
    startDate: string,
    endDate: string
): string => {
    return `${formatDate(startDate)} to ${"\n"} ${formatDate(endDate)}`
}
// Format a single date using date-fns token (default "P")
export const formatDate = (date: string | Date, fmt: string = "P"): string => {
    let d: Date | null = null

    if (date instanceof Date) {
        d = date
    } else if (typeof date === "string") {
        // Try ISO first
        const iso = parseISO(date)
        if (isValid(iso)) {
            d = iso
        } else {
            // Try common non-ISO patterns
            const patterns = [
                "dd-MM-yyyy",
                "dd/MM/yyyy",
                "yyyy-MM-dd",
                "yyyy/MM/dd",
            ] as const
            for (const p of patterns) {
                const parsed = parse(date, p, new Date())
                if (isValid(parsed)) {
                    d = parsed
                    break
                }
            }
        }
    }

    if (!d || !isValid(d)) return ""
    return format(d, fmt)
}
export const getMonthName = (monthNumber: number): string => {
    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ]
    if (monthNumber < 1 || monthNumber > 12) {
        throw new Error("Month number must be between 1 and 12")
    }
    return monthNames[monthNumber - 1]
}
