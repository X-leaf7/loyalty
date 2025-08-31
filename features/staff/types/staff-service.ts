import { BusinessStaff } from "./staff";

export interface FetchStaffsQuery {
    query?: string
    skip?: number
    limit?: number
}

export interface FetchStaffsResponse {
    users: BusinessStaff[]
    total_count: number
}

export interface StaffService {
    fetchStaffs(query: FetchStaffsQuery): Promise<FetchStaffsResponse>
}
