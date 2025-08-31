import { handleFetch } from "@/shared/lib"

import {
  Business,
  BusinessCreate,
  BusinessService,
  GetBusinessesResponse
} from "../types"

export const businessService: BusinessService = {
  async getBusinesses(query?: string, skip?: number, limit?: number): Promise<GetBusinessesResponse> {
    const params = new URLSearchParams()
    if (query !== undefined) params.append("query", query)
    if (skip !== undefined) params.append("skip", skip.toString())
    if (limit !== undefined) params.append("limit", limit.toString())

    return await handleFetch(`/api/business?${params.toString()}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
  },

  async createBusiness(data: FormData | BusinessCreate): Promise<Business> {
    const isFormData = data instanceof FormData
    return await handleFetch("/api/business", {
      method: "POST",
      ...(isFormData
        ? { body: data }
        : {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }),
    })
  },

  async getBusinessById(businessId: string): Promise<Business> {
    return await handleFetch(`/api/business/${businessId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
  },

  async editBusiness(businessId: string, data: FormData): Promise<Business> {
    return await handleFetch(`/api/business/${businessId}`, {
      method: "PUT",
      body: data,
    })
  },

  async deleteBusiness(businessId: string): Promise<void> {
    await handleFetch(`/api/business/${businessId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    })
  },
}
