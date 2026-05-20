export interface IPayroll {
    company?: {
        id: string
        name: string
    }
    companyId: string
    createdAt: string
    deletedAt: string | null
    id: string
    isDeleted: boolean
    month: number
    name: string
    payslips?: IPayslip[]
    status: string
    updatedAt: string
    year: number
    _count?: {
        payslips: number
    }
}

export interface IPayslip {
    allowances: number
    bankId: string
    basicSalary: number
    companyId: string
    createdAt: string
    deductions: number
    deletedAt: string | null
    bank: {
        accountNumber: string
        bankName: string
        id: string
    }
    employee: {
        id: string
        firstName: string
        lastName: string
        email: string
        position: string
        startDate: string
        // … other employee fields
    }
    employeeId: string
    id: string
    isDeleted: boolean
    netSalary: number
    paymentDate: string | null
    payrollId: string
    status: string
    tax: number
    updatedAt: string
}
