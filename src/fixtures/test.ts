import { test as base } from '@playwright/test';
import { NotesApi } from '../api/notesApi';
import { makeUser, TestUser } from '../utils/testData';

type Fixtures = {
  notesApi: NotesApi;
  testUser: TestUser;
  authToken: string;
};

export const test = base.extend<Fixtures>({
  notesApi: async ({ request }, use) => {
    await use(new NotesApi(request));
  },

  testUser: async ({}, use) => {
    await use(makeUser());
  },

  authToken: async ({ notesApi, testUser }, use) => {
    const token = await notesApi.createAuthenticatedUser(testUser);
    await use(token);
  },
});

export { expect } from '@playwright/test';
