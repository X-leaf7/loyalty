import { handleFetch } from "@/shared/lib"
import {
  RulesService,
  Rule,
  FetchRulesQuery,
  FetchRulesResponse
} from "../types"

export const realRulesService: RulesService = {
  async getRules(query: FetchRulesQuery): Promise<FetchRulesResponse> {
    const params = new URLSearchParams()
    if (query.businessId) params.append("business_id", query.businessId)
    if (query.eventId) params.append("event_id", query.eventId)
    if (query.skip) params.append("skip", query.skip.toString())
    if (query.limit) params.append("limit", query.limit.toString())

    return await handleFetch(`/api/rules?${params.toString()}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
  },

  async getRule(id: string): Promise<Rule | undefined> {
    return await handleFetch(`/api/rules/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
  },

  async createRule(rule: Omit<Rule, "id">): Promise<Rule> {
    return await handleFetch("/api/rules", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rule),
    })
  },

  async updateRule(id: string, rule: Partial<Rule>): Promise<Rule | undefined> {
    return await handleFetch(`/api/rules/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rule),
    })
  },

  async updateRuleStatus(id: string, is_active: boolean): Promise<Rule | undefined> {
    return this.updateRule(id, { is_active })
  },

  async deleteRule(id: string): Promise<boolean> {
    return await handleFetch(`/api/rules/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    })
  },
}
