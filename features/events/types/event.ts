export interface Event {
    id: string; // UUID
    business_id: string; // UUID
    business_name: string;
    event_key: string;
    event_name: string;
    description?: string | null;
    event_metadata?: Record<string, any> | null;
    created_at: string; // ISO datetime string
    updated_at: string; // ISO datetime string
}
