import { Business, BusinessCreate, BusinessUpdate } from "./business"

export interface GetBusinessesResponse {
  total_count: number
  businesses: Business[]
}

export interface BusinessService {
  getBusinesses(query?: string, skip?: number, limit?: number): Promise<GetBusinessesResponse>
  createBusiness(data: FormData | BusinessCreate): Promise<Business>
  getBusinessById(businessId: string): Promise<Business>
  editBusiness(businessId: string, data: FormData): Promise<Business>
  deleteBusiness(businessId: string): Promise<void>
}
