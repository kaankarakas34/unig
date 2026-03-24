import { z } from 'zod';

export const submitApplicationSchema = z.object({
  fullName: z.string().min(3, 'Ad Soyad en az 3 karakter olmalıdır.'),
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
  phone: z.string().min(10, 'Telefon numarası en az 10 karakter olmalıdır.'),
  city: z.string().optional(),
  district: z.string().optional(),
  school: z.string().optional(),
  department: z.string().optional(),
  hobbies: z.string().optional(),
  curiosityTopic: z.string().optional(),
  contribution: z.string().optional(),
  sharingPreference: z.string().optional(),
  mentorshipExperience: z.string().optional(),
  contentFollowed: z.string().optional(),
  futureVision: z.string().optional(),
  communityExpectation: z.string().optional(),
});

export type SubmitApplicationInput = z.infer<typeof submitApplicationSchema>;
