export interface Rule {
  id: string;
  business_id: string;
  business_name: string;
  event_id: string;
  name: string;
  condition_json: Record<string, any> | null;
  effect_json: Record<string, any> | null;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
