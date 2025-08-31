export interface CreateRandomUsersPayload {
    business_id: string
    count: number
}

export interface SimulateMemberEventsPayload extends CreateRandomUsersPayload {
    member_ids?: string[]
}

export interface SimulationService {
    createRandomUsers(payload: CreateRandomUsersPayload): Promise<boolean>
    simulateMemberEvents(payload: SimulateMemberEventsPayload): Promise<boolean>
}
