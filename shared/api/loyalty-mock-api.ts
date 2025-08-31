import { delay } from "@/shared/utils/delay"
import type { Member } from "@/shared/types/member"
import type { Rule } from "@/shared/types/rule"
import type { Reward } from "@/shared/types/reward"

// Mock data
const mockMembers: Member[] = [
  {
    id: "1",
    full_name: "John Doe",
    email: "john@example.com",
    points_balance: 1250,
    status: "active",
    created_at: "2024-03-15",
  },
  {
    id: "2",
    full_name: "Jane Smith",
    email: "jane@example.com",
    points_balance: 890,
    status: "active",
    created_at: "2024-03-14",
  },
  {
    id: "3",
    full_name: "Mike Johnson",
    email: "mike@example.com",
    points_balance: 2100,
    status: "suspended",
    created_at: "2024-03-10",
  },
  {
    id: "4",
    full_name: "Sarah Williams",
    email: "sarah@example.com",
    points_balance: 450,
    status: "active",
    created_at: "2024-03-08",
  },
  {
    id: "5",
    full_name: "David Brown",
    email: "david@example.com",
    points_balance: 1780,
    status: "active",
    created_at: "2024-03-05",
  },
]

const mockRules: Rule[] = [
  {
    id: "1",
    name: "First Purchase Bonus",
    description: "Earn points on first purchase",
    pointsValue: "100 points",
    status: "active",
    createdAt: "2024-02-10",
  },
  {
    id: "2",
    name: "Referral Bonus",
    description: "Earn points when you refer a friend",
    pointsValue: "500 points per referral",
    status: "active",
    createdAt: "2024-02-15",
  },
  {
    id: "3",
    name: "Monthly Spend Target",
    description: "Double points when spending over $100 in a month",
    pointsValue: "Multiply Points: 2x",
    status: "active",
    createdAt: "2024-02-20",
  },
  {
    id: "4",
    name: "Loyalty Tier Upgrade",
    description: "Upgrade customers to Gold tier after 10 purchases",
    pointsValue: "Grant Tier Upgrade: Gold",
    status: "suspended",
    createdAt: "2024-03-01",
  },
]

const mockRewards: Reward[] = [
  {
    id: "1",
    name: "Free Coffee",
    description: "Redeem for a free coffee at any location",
    pointsCost: 500,
    status: "active",
    redemptions: 124,
  },
  {
    id: "2",
    name: "10% Discount",
    description: "Get 10% off your next purchase",
    pointsCost: 1000,
    status: "active",
    redemptions: 87,
  },
  {
    id: "3",
    name: "Free Shipping",
    description: "Free shipping on your next order",
    pointsCost: 750,
    status: "active",
    redemptions: 56,
  },
  {
    id: "4",
    name: "VIP Experience",
    description: "Exclusive VIP experience at our flagship store",
    pointsCost: 5000,
    status: "suspended",
    redemptions: 12,
  },
  {
    id: "5",
    name: "Gift Card",
    description: "$25 gift card to use on any purchase",
    pointsCost: 2500,
    status: "active",
    redemptions: 43,
  },
  {
    id: "6",
    name: "Early Access",
    description: "Early access to new products",
    pointsCost: 1500,
    status: "active",
    redemptions: 31,
  },
]

const mockMetrics = {
  totalMembers: {
    value: "1,234",
    change: "+20%",
    trend: "up",
  },
  activePoints: {
    value: "45.2K",
    change: "+12%",
    trend: "up",
  },
  rewardsClaimed: {
    value: "342",
    change: "+8%",
    trend: "up",
  },
  revenueImpact: {
    value: "$12.4K",
    change: "+15%",
    trend: "up",
  },
}

// API methods
export const loyaltyApi = {
  // Members
  async getMembers(): Promise<Member[]> {
    await delay(800)
    return [...mockMembers]
  },

  async getRecentMembers(): Promise<Member[]> {
    await delay(500)
    return mockMembers.slice(0, 3)
  },

  async getMember(id: string): Promise<Member | undefined> {
    await delay(300)
    return mockMembers.find((member) => member.id === id)
  },

  async createMember(member: Omit<Member, "id">): Promise<Member> {
    await delay(1000)
    const newMember = {
      id: String(mockMembers.length + 1),
      ...member,
    }
    mockMembers.push(newMember)
    return newMember
  },

  async updateMember(id: string, member: Partial<Member>): Promise<Member | undefined> {
    await delay(1000)
    const index = mockMembers.findIndex((m) => m.id === id)
    if (index !== -1) {
      mockMembers[index] = { ...mockMembers[index], ...member }
      return mockMembers[index]
    }
    return undefined
  },

  async deleteMember(id: string): Promise<boolean> {
    await delay(1000)
    const index = mockMembers.findIndex((m) => m.id === id)
    if (index !== -1) {
      mockMembers.splice(index, 1)
      return true
    }
    return false
  },

  // Rules
  async getRules(): Promise<Rule[]> {
    await delay(800)
    return [...mockRules]
  },

  async getRule(id: string): Promise<Rule | undefined> {
    await delay(300)
    return mockRules.find((rule) => rule.id === id)
  },

  async createRule(rule: Omit<Rule, "id">): Promise<Rule> {
    await delay(1000)
    const newRule = {
      id: String(mockRules.length + 1),
      ...rule,
    }
    mockRules.push(newRule)
    return newRule
  },

  async updateRule(id: string, rule: Partial<Rule>): Promise<Rule | undefined> {
    await delay(1000)
    const index = mockRules.findIndex((r) => r.id === id)
    if (index !== -1) {
      mockRules[index] = { ...mockRules[index], ...rule }
      return mockRules[index]
    }
    return undefined
  },

  async updateRuleStatus(id: string, status: string): Promise<Rule | undefined> {
    await delay(500)
    return this.updateRule(id, { status })
  },

  async deleteRule(id: string): Promise<boolean> {
    await delay(1000)
    const index = mockRules.findIndex((r) => r.id === id)
    if (index !== -1) {
      mockRules.splice(index, 1)
      return true
    }
    return false
  },

  // Rewards
  async getRewards(): Promise<Reward[]> {
    await delay(800)
    return [...mockRewards]
  },

  async getReward(id: string): Promise<Reward | undefined> {
    await delay(300)
    return mockRewards.find((reward) => reward.id === id)
  },

  async createReward(reward: Omit<Reward, "id">): Promise<Reward> {
    await delay(1000)
    const newReward = {
      id: String(mockRewards.length + 1),
      ...reward,
    }
    mockRewards.push(newReward)
    return newReward
  },

  async updateReward(id: string, reward: Partial<Reward>): Promise<Reward | undefined> {
    await delay(1000)
    const index = mockRewards.findIndex((r) => r.id === id)
    if (index !== -1) {
      mockRewards[index] = { ...mockRewards[index], ...reward }
      return mockRewards[index]
    }
    return undefined
  },

  async deleteReward(id: string): Promise<boolean> {
    await delay(1000)
    const index = mockRewards.findIndex((r) => r.id === id)
    if (index !== -1) {
      mockRewards.splice(index, 1)
      return true
    }
    return false
  },

  // Dashboard data
  async getMetrics() {
    await delay(1000)
    return mockMetrics
  },
}
