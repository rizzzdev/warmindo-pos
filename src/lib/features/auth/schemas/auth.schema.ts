import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username wajib diisi').trim(),
  pin: z.string().min(1, 'PIN Akses wajib diisi').trim()
});

export type LoginFormData = z.infer<typeof loginSchema>;
