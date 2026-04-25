import { z } from 'zod';

export const updateMeSchema = z.object({
  displayName: z.string().min(1).max(64).optional(),
  bio: z.string().max(280).optional(),
  language: z.enum(['TR', 'EN']).optional(),
  avatarUrl: z.string().url().optional(),
});

export type UpdateMeInput = z.infer<typeof updateMeSchema>;
