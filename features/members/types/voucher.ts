export interface Voucher {
    title: string
    description: string
    value: string
    status: string
    code?: string
    issuedDate: string
    expireDate?: string
    redeemedDate?: string
}
