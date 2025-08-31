import { realMemberService } from "./real-members.service"
import type { MemberService } from "../types"
import { USE_MOCK_MEMBER_API } from "../constants"

export const memberService: MemberService = realMemberService
    