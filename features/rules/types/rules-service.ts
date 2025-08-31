import type { Rule } from "./rule"

export interface FetchRulesQuery {
    businessId?: string
    eventId?: string
    skip?: number
    limit?: number
}

export interface FetchRulesResponse {
    rules: Rule[]
    total_count: number
}

export interface RulesService {
    getRules(query: FetchRulesQuery): Promise<FetchRulesResponse>
    getRule(id: string): Promise<Rule | undefined>
    createRule(rule: Omit<Rule, "id">): Promise<Rule>
    updateRule(id: string, rule: Partial<Rule>): Promise<Rule | undefined>
    deleteRule(id: string): Promise<boolean>
    updateRuleStatus(id: string, isActive: boolean): Promise<Rule | undefined>
}
