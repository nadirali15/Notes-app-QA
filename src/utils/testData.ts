export type TestUser = {
  name: string;
  email: string;
  password: string;
};

export type NoteInput = {
  title: string;
  description: string;
  category: 'Home' | 'Work' | 'Personal';
};

export function uniqueSuffix(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function makeUser(prefix = 'qa'): TestUser {
  const suffix = uniqueSuffix();
  return {
    name: `QA User ${suffix}`,
    email: `${prefix}.${suffix}@example.com`,
    password: 'Password123!',
  };
}

export function makeNote(overrides: Partial<NoteInput> = {}): NoteInput {
  const suffix = uniqueSuffix();
  return {
    title: overrides.title ?? `Policy follow-up ${suffix}`,
    description: overrides.description ?? `Check carrier quote status for account ${suffix}.`,
    category: overrides.category ?? 'Work',
  };
}
