interface UserDoc { id: string; email: string; passwordHash: string; }
type PublicUser = Omit<UserDoc, 'passwordHash'>;
