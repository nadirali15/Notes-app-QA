import { test } from '../../src/fixtures/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { NotesPage } from '../../src/pages/NotesPage';
import { makeNote } from '../../src/utils/testData';

test('creates test data through the API and verifies it through the UI', async ({
  page,
  notesApi,
  testUser,
  authToken,
}) => {
  const note = makeNote({
    title: 'API seeded renewal task',
    description: 'Visible in the UI without paying the setup cost of UI note creation.',
    category: 'Work',
  });
  await notesApi.createNote(authToken, note);

  await new LoginPage(page).goto();
  await new LoginPage(page).login(testUser);

  const notesPage = new NotesPage(page);
  await notesPage.expectLoaded();
  await notesPage.expectNoteVisible(note);
});
