export interface IPayment {
    amount: number
    companyId: string
    createdAt: string
    deletedAt: string | null
    id: string
    isDeleted: boolean
    reference: string
    status: string
    updatedAt: string
    walletId: string
}
