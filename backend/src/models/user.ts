export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: 'ADMIN' | 'MEMBER' | 'INSTRUCTOR';
  avatar_url?: string;
  created_at: Date;
  updated_at: Date;
}
