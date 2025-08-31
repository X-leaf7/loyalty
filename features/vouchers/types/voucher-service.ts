import type { MemberVoucher } from "./voucher"

export interface GetVoucherQuery {
    memberId?: string
    businessId?: string
    rewardId?: string
    skip?: number
    limit?: number
}

export interface GetVoucherResponse {
    total_count: number
    vouchers: MemberVoucher[]
}

export interface VoucherService {
    getVouchers(query: GetVoucherQuery): Promise<GetVoucherResponse>
}
