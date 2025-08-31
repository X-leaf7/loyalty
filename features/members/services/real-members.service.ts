import { handleFetch } from "@/shared/lib"
import {
    MemberService,
    CreateBusinessUserPayload,
    GetMembersQuery,
    UpdateMemberPayload,
    UpdateUserPayload,
    AdjustMemberPointsPayload
} from "../types"

export const realMemberService: MemberService = {
    async createBusinessUser(payload: CreateBusinessUserPayload) {
        return await handleFetch('/api/members', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        })
    },

    async getMembers(query: GetMembersQuery) {
        const params = new URLSearchParams()
        if (query.businessId) params.append("business_id", query.businessId)
        if (query.query) params.append("query", query.query)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())
            
        return await handleFetch(`/api/members?${params.toString()}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
    },

    async getMember(id) {
        return await handleFetch(`/api/members/${id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
    },

    async createMember(member) {
        const res = await fetch('/api/members', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(member)
        })

        if (!res.ok) {
            throw new Error('Creating member failed')
        }

        const createdMember = await res.json()
        return createdMember
    },

    async updateUser(id, user: UpdateUserPayload) {
        return await handleFetch(`/api/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        })
    },

    async updateMember(id, member: UpdateMemberPayload) {
        return handleFetch(`/api/members/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(member)
        })
    },

    async deleteMember(id) {
        const res = await fetch(`/api/members/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
        })

        if (!res.ok) {
            const errorMessage = await res.text()
            throw new Error(`Deleting member failed: ${errorMessage}`)
        }

        return true
    },

    async getMemberEvents(id: string) {
        const params = new URLSearchParams()
        params.append("member_id", id)

        return await handleFetch(`/api/members/activities?${params.toString()}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
    },

    async getMemberVouchers(id: string) {
        return {
            memberVouchers: [],
            memberVouchersTotalCount: 0,
        }
    },

    async adjustMemberPoints(id: string, payload: AdjustMemberPointsPayload) {
        return await handleFetch(`/api/members/${id}/points`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        })
    },
}
