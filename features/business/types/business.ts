export enum BusinessStatus {
  Active = "active",
  suspended = "suspended",
}

export interface Business {
  id: string // UUID
  name: string
  firebase_tenant_id: string
  logo_url?: string | null
  status: BusinessStatus
  created_at: string // ISO format
  updated_at: string
}

export interface BusinessCreate {
  name: string
  logo_url?: string | null
  status?: BusinessStatus
  business_admin_email: string
  business_admin_password: string
}

export interface BusinessUpdate {
  name?: string
  logo_url?: string
  status?: BusinessStatus
}
