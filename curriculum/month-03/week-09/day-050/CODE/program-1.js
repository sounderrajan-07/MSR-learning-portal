import { z } from 'zod';
const signupSchema = z.object({
  name: z.string().min(2, 'Name too short'),
  email: z.string().email('Invalid email'),
  age: z.coerce.number().int().min(16),
});
console.log(signupSchema.safeParse({ name: 'Arun', email: 'a@b.com', age: '20' }).success);
