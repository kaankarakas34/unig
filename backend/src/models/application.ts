export interface Application {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city?: string;
  district?: string;
  school?: string;
  department?: string;
  hobbies?: string;
  curiosity_topic?: string;
  contribution?: string;
  sharing_preference?: string;
  mentorship_experience?: string;
  content_followed?: string;
  future_vision?: string;
  community_expectation?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: Date;
  updated_at: Date;
}
