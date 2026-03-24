export interface Event {
  id: string;
  title: string;
  description?: string;
  start_time: Date;
  end_time: Date;
  location?: string;
  capacity?: number;
  organizer_id?: string;
  created_at: Date;
  updated_at: Date;
}

export interface EventParticipant {
  id: string;
  user_id: string;
  event_id: string;
  status: 'JOINED' | 'WAITLIST';
  joined_at: Date;
}
