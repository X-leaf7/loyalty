"use client"

import React, { useCallback, useEffect, useState } from "react"
import Link from "next/link"

import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Card, CardContent } from "@/shared/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select"
import { useBusinessContext } from "@/features/business/providers"
import { CreateRandomUsersPayload, SimulateMemberEventsPayload } from "../types"
import { simulationService } from "../services"
import { toast } from "sonner"
import { GetMembersQuery, Member } from "@/features/members/types"
import { memberService } from "@/features/members/services"

const SimulationPage: React.FC = () => {
  const { businesses, fetchBusinesses } = useBusinessContext()

  const [selectedBusinessIdForUsers, setSelectedBusinessIdForUsers] = useState<string>("")
  const [userCount, setUserCount] = useState<string>("")
  const [selectedBusinessIdForEvents, setSelectedBusinessIdForEvents] = useState<string>("")
  const [membersInSelectedBusiness, setMembersInSelectedBusiness] = useState<Member[]>([])
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([])
  const [eventCount, setEventCount] = useState<string>("")
  const [simulating, setSimulating] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      await fetchBusinesses()
    } catch (error) {
      console.log('Error while fetching businesses: ', error)
      toast.error("Fetching businesses failed")
    } finally {
      setLoading(false)
    }
  }, [fetchBusinesses])

  useEffect(() => {
    const fetchMembersInSelectedBusiness = async () => {
      if (selectedBusinessIdForEvents === "") return

      const getMembersQuery: GetMembersQuery = {
        businessId: selectedBusinessIdForEvents
      }

      const response = await memberService.getMembers(getMembersQuery)

      setMembersInSelectedBusiness(response.members)
    }

    fetchMembersInSelectedBusiness()
  }, [selectedBusinessIdForEvents])

  useEffect(() => {
    fetchData()
  }, [])

  const handleCreateUsers = useCallback(async () => {
    try {
      setSimulating(true)
      const payload: CreateRandomUsersPayload = {
        business_id: selectedBusinessIdForUsers,
        count: Number(userCount)
      }
      console.log("Creating", userCount, "users for", selectedBusinessIdForUsers)

      await simulationService.createRandomUsers(payload)
      toast.success("Creating Random Users successfully!")
    } catch (error) {
      console.log('Creating random users failed: ', error)
      toast.error("Creating random users failed")
    } finally {
      setSimulating(false)
    }
  }, [
    selectedBusinessIdForUsers,
    userCount,
    simulationService
  ])

  const handleTriggerEvents = useCallback(async () => {
    try {
      setSimulating(true)
      const payload: SimulateMemberEventsPayload = {
        business_id: selectedBusinessIdForEvents,
        count: Number(eventCount),
        member_ids: selectedMemberIds.length > 0 ? selectedMemberIds : undefined
      }
      console.log("Triggering", eventCount, "events for", selectedBusinessIdForEvents)

      await simulationService.simulateMemberEvents(payload)
      toast.success('Member events simulation succeeded!')
    } catch (error) {
      console.log('Member events simulation failed: ', error)
      toast.error('Member events simulation failed')
    } finally {
      setSimulating(false)
    }
  }, [
    selectedBusinessIdForEvents,
    eventCount,
    selectedMemberIds,
    simulationService
  ])

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-12">
      {/* Section 1: Create Random Users */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Create Random Users</h2>
          <div className="space-y-2">
            <Label>Select Business</Label>
            <Select value={selectedBusinessIdForUsers} onValueChange={setSelectedBusinessIdForUsers}>
              <SelectTrigger>
                <SelectValue placeholder="Select a business" />
              </SelectTrigger>
              <SelectContent>
                {businesses.map((b) => (
                  <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Number of Users</Label>
            <Input
              type="number"
              min={1}
              value={userCount}
              onChange={(e) => setUserCount(e.target.value)}
              placeholder="Enter number of users to create"
            />
          </div>
          <Button onClick={handleCreateUsers} disabled={loading || simulating}>
            Create Users
          </Button>
          <p className="text-sm text-muted-foreground">
            <Link href="/members" className="text-blue-600 hover:underline">
              Go to Members page to check created users
            </Link>
          </p>
        </CardContent>
      </Card>

      {/* Section 2: Simulate Member Events */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Simulate Member Events</h2>
          <div className="space-y-2">
            <Label>Select Business</Label>
            <Select value={selectedBusinessIdForEvents} onValueChange={setSelectedBusinessIdForEvents}>
              <SelectTrigger>
                <SelectValue placeholder="Select a business" />
              </SelectTrigger>
              <SelectContent>
                {businesses.map((b) => (
                  <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {membersInSelectedBusiness.length > 0 && (
            <div className="space-y-2">
              <Label>Select Members (Optional)</Label>
              <div className="border rounded p-2 max-h-48 overflow-y-auto space-y-1">
                {membersInSelectedBusiness.map((m) => (
                  <label key={m.id} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      value={m.id}
                      checked={selectedMemberIds.includes(m.id)}
                      onChange={(e) => {
                        const checked = e.target.checked
                        setSelectedMemberIds((prev) =>
                          checked ? [...prev, m.id] : prev.filter((id) => id !== m.id)
                        )
                      }}
                    />
                    {m.full_name || m.email}
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label>Number of Events</Label>
            <Input
              type="number"
              min={1}
              value={eventCount}
              onChange={(e) => setEventCount(e.target.value)}
              placeholder="Enter number of events to trigger"
            />
          </div>
          <Button onClick={handleTriggerEvents} disabled={loading || simulating}>
            Trigger Events
          </Button>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>
              <Link href="/transactions" className="text-blue-600 hover:underline">
                Go to Transactions page to check member transactions
              </Link>
            </p>
            <p>
              <Link href="/members" className="text-blue-600 hover:underline">
                Go to Members page to check member points increased
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default SimulationPage;
