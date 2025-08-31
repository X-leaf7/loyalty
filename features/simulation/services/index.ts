import { handleFetch } from "@/shared/lib"

import {
    CreateRandomUsersPayload,
    SimulateMemberEventsPayload,
    SimulationService
} from "../types"

export const simulationService: SimulationService = {
    async createRandomUsers(payload: CreateRandomUsersPayload): Promise<boolean> {
        return await handleFetch(`/api/simulation/create-users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
    },

    async simulateMemberEvents(payload: SimulateMemberEventsPayload): Promise<boolean> {
        return await handleFetch(`/api/simulation/member-events`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
    }
}
