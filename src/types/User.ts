export interface IUser {
    companyId: string
    createdAt: string
    deletedAt: string
    email: string
    emailVerified: boolean
    firstName: string
    id: string
    isActive: boolean
    isDeleted: boolean
    lastName: string
    password: string
    picture: string
    refreshToken: string
    role: string
    token: string
    updatedAt: string
}

// export interface IEmployee extends IUser {
//     bankAccount: string;
//     address: string;
//     taxId: string
// }

export interface IEmployee {
    address: string
    bankAccount: string | null
    company: {
        id: string
        name: string
        logo: string
        RCNumber: string
        industry: string
    }
    companyId: string
    createdAt: string
    deletedAt: string | null
    department: string
    email: string
    emailVerified: boolean
    firstName: string
    id: string
    isActive: boolean
    isDeleted: boolean
    lastName: string
    phone: string
    picture: string | null
    position: string
    refreshToken: string
    salary: number
    startDate: string
    taxId: string | null
    token: string
    updatedAt: string
}
