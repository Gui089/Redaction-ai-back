import z from 'zod';

export const createUserSchema = z.object({
  name:z.string(),
  email:z.string(),
  password:z.string().min(6)
}).required();

export type CreateUserDto = z.infer<typeof createUserSchema>;