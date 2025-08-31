"use client"

import type React from "react"
import { UIProvider } from "@/shared/layout/contexts/ui-context"
import { AuthProvider } from "@/features/auth/contexts/auth-context"
import { TransactionProvider } from "@/features/transactions/providers"
import { BusinessProvider } from "@/features/business/providers"
import { MemberProvider } from "@/features/members/providers"
import { VouchersProvider } from "@/features/vouchers/providers"
import { EventProvider } from "@/features/events/providers"
import { DashboardProvider } from "@/features/dashboard/providers"
import { RulesProvider } from "@/features/rules/providers/rules-context"
import { RewardsProvider } from "@/features/rewards/providers"
import { StaffProvider } from "@/features/staff/providers"
import { TierProvider } from "@/features/tiers/providers"
import { MemberActivityProvider } from "@/features/activities/providers"
import { MemberCardsProvider } from "@/features/cards/providers"

interface AppProvidersProps {
  children: React.ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AuthProvider>
      <UIProvider>
        <TransactionProvider>
          <BusinessProvider>
            <MemberProvider>
              <VouchersProvider>
                <DashboardProvider>
                  <RulesProvider>
                    <RewardsProvider>
                      <EventProvider>
                        <StaffProvider>
                          <TierProvider>
                            <MemberActivityProvider>
                              <MemberCardsProvider>
                                {children}
                              </MemberCardsProvider>
                            </MemberActivityProvider>
                          </TierProvider>
                        </StaffProvider>
                      </EventProvider>
                    </RewardsProvider>
                  </RulesProvider>
                </DashboardProvider>
              </VouchersProvider>
            </MemberProvider>
          </BusinessProvider>
        </TransactionProvider>
      </UIProvider>
    </AuthProvider>
  )
}
