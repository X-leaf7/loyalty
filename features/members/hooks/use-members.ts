"use client"

import { useEffect, useState } from "react"
import { membersApi } from "../services/mock-members.service"
import { Member } from "../types/member"

export function useMembers() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchMembers() {
      try {
        setLoading(true)
        const data = await membersApi.getMembers()
        setMembers(data)
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to fetch members"))
        console.error("Failed to fetch members:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchMembers()
  }, [])

  const addMember = async (member: Omit<Member, "id">) => {
    try {
      const newMember = await membersApi.createMember(member)
      setMembers((prev) => [...prev, newMember])
      return newMember
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to add member"))
      console.error("Failed to add member:", err)
      throw err
    }
  }

  const updateMember = async (id: string, memberData: Partial<Member>) => {
    try {
      const updatedMember = await membersApi.updateMember(id, memberData)
      if (updatedMember) {
        setMembers((prev) => prev.map((member) => (member.id === id ? updatedMember : member)))
      }
      return updatedMember
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to update member"))
      console.error("Failed to update member:", err)
      throw err
    }
  }

  const deleteMember = async (id: string) => {
    try {
      const success = await membersApi.deleteMember(id)
      if (success) {
        setMembers((prev) => prev.filter((member) => member.id !== id))
      }
      return success
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to delete member"))
      console.error("Failed to delete member:", err)
      throw err
    }
  }

  return {
    members,
    loading,
    error,
    addMember,
    updateMember,
    deleteMember,
  }
}
