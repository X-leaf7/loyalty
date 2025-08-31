import { MemberTransaction } from "./transaction"

export interface GetTransactionsQuery {
    memberId?: string
    businessId?: string
    skip?: number
    limit?: number
}

export interface GetTransactionsResponse {
    transactions: MemberTransaction[]
    total_count: number
}

export interface TransactionService {
    getTransactions(query: GetTransactionsQuery): Promise<GetTransactionsResponse>
}
