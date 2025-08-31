import { handleFetch } from "@/shared/lib"
import {
    TransactionService,
    GetTransactionsQuery,
    GetTransactionsResponse
} from "../types"

export const transactionService: TransactionService = {
    async getTransactions(query: GetTransactionsQuery): Promise<GetTransactionsResponse> {
        const params = new URLSearchParams()

        if (query.businessId) params.append("business_id", query.businessId)
        if (query.memberId) params.append("member_id", query.memberId)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())

        return await handleFetch(`/api/transactions?${params.toString()}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        })
    }
}
