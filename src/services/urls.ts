export const URLS = {
    userAuth: "/user-auth",
    company: "/company",
    employee: "/employees",
    payroll: "/payroll",
    payslip: "/payslips",
    company_user: "/CompanyUsers",
    upload: "/upload",
    notifications: "/notifications",
    bank: "/bank",
    analytics: (companyId: string) => `/analytics/${companyId}`,
    activePayrollPayslipAnalytics: (companyId: string) =>
        `/analytics/payslips/active/${companyId}`,
}
