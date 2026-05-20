import type { Employee } from "@/types/types"

// utils/dateUtils.ts
export const dateUtils = {
    // Get start and end dates for the last three months
    getLastThreeMonthsRange: () => {
        const now = new Date()
        const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1)

        const twoMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 2, 1)

        return {
            startDate: twoMonthsAgo,
            endDate: now,
            currentMonth,
            previousMonth: new Date(now.getFullYear(), now.getMonth() - 1, 1),
            twoMonthsAgo,
        }
    },

    // Format date to YYYY-MM-DD
    formatDate: (date: Date): string => {
        return date.toISOString().split("T")[0]
    },

    // Get month name and year
    getMonthName: (date: Date): string => {
        return date.toLocaleString("default", {
            month: "long",
            year: "numeric",
        })
    },

    // Get month key (YYYY-MM)
    getMonthKey: (date: Date): string => {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
            2,
            "0"
        )}`
    },

    // Check if date is within last three months
    isWithinLastThreeMonths: (dateString: string): boolean => {
        const date = new Date(dateString)
        const threeMonthsAgo = new Date()
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)

        return date >= threeMonthsAgo
    },

    // Group employees by month
    groupEmployeesByMonth: (
        employees: Employee[]
    ): Record<string, Employee[]> => {
        const grouped: Record<string, Employee[]> = {}

        employees.forEach((employee) => {
            const monthKey = dateUtils.getMonthKey(
                new Date(employee?.createdAt as any)
            )
            if (!grouped[monthKey]) {
                grouped[monthKey] = []
            }
            grouped[monthKey].push(employee)
        })

        return grouped
    },

    // Days remaining until the start of next month
    getDaysUntilNextMonth: (refDate: Date = new Date()): number => {
        const today = new Date(
            refDate.getFullYear(),
            refDate.getMonth(),
            refDate.getDate()
        )
        const startOfNextMonth = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            1
        )
        const msDiff = startOfNextMonth.getTime() - today.getTime()
        const dayMs = 1000 * 60 * 60 * 24
        return Math.max(0, Math.ceil(msDiff / dayMs))
    },

    // Days remaining until the start of a given month number (1-12)
    getDaysUntilMonth: (month: number, refDate: Date = new Date()): number => {
        if (month < 1 || month > 12) return 0
        const currentMonth = refDate.getMonth() + 1 // 1-12
        let targetYear = refDate.getFullYear()
        if (month <= currentMonth) {
            targetYear += 1 // target month in next year if same or past
        }
        const today = new Date(
            refDate.getFullYear(),
            refDate.getMonth(),
            refDate.getDate()
        )
        const startOfTargetMonth = new Date(targetYear, month - 1, 1)
        const msDiff = startOfTargetMonth.getTime() - today.getTime()
        const dayMs = 1000 * 60 * 60 * 24
        return Math.max(0, Math.ceil(msDiff / dayMs))
    },
}
