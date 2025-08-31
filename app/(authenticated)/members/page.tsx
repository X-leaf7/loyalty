import { Suspense } from "react"
import { MembersPage } from "@/features/members"

export default function Members() {
  return (
    <Suspense>
      <MembersPage />
    </Suspense>
  )
}
