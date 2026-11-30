const pwSchema = z.object({ pw: z.string().min(8), confirm: z.string() })
  .refine(d => d.pw === d.confirm, { message: 'Passwords must match', path: ['confirm'] });
