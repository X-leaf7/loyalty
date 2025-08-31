import { mockAuthService } from "./mock-auth.service"
import { realAuthService } from "./real-auth.service"
import type { AuthService } from "../types"
import { USE_MOCK_API } from "../constants"

export const authService: AuthService = USE_MOCK_API ? mockAuthService : realAuthService
