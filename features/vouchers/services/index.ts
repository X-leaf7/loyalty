import { handleFetch } from "@/shared/lib"
import {
    VoucherService,
    GetVoucherQuery
} from "../types"

export const voucherService: VoucherService = {
    async getVouchers(query: GetVoucherQuery) {
        const params = new URLSearchParams()

        if (query.businessId) params.append("business_id", query.businessId)
        if (query.memberId) params.append("member_id", query.memberId)
        if (query.rewardId) params.append("reward_id", query.rewardId)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())

        return handleFetch(`/api/vouchers?${params.toString()}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        })
    }
}
