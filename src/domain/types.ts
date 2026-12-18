export type EventStatus = "pending" | "delivered" | "failed";

export interface Endpoint {
  id: string;
  url: string;
  secret: string;
  is_active: boolean;
  created_at: Date;
}

export interface WebHookEvent {
  id: string;
  endpoint_id: string;
  event_type: string;
  payload: Record<string, unknown>;
  status: EventStatus;
  attemps_count: Date;
  next_retry_at: Date;
  created_at: Date;
}

export interface Delivery {
  id: string;
  event_id: string;
  attemp_number: number;
  response_status: number;
  response_body: string;
  error_mensage: string;
  duartion_ms: number;
  created_at: Date;
}
