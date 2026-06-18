import { test, expect } from '../../src/fixtures/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { NotesPage } from '../../src/pages/NotesPage';
import { RegisterPage } from '../../src/pages/RegisterPage';
import { makeNote, makeUser } from '../../src/utils/testData';

test.describe('Notes UI', () => {
  test('registers, creates a note, and shows it in the list', async ({ page }) => {
    const user = makeUser('ui');
    const note = makeNote({ category: 'Work' });
    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);
    const notesPage = new NotesPage(page);

    await registerPage.goto();
    await registerPage.register(user);
    await expect(page.getByText(/user account created successfully/i)).toBeVisible();

    await loginPage.goto();
    await loginPage.login(user);
    await notesPage.expectLoaded();
    await notesPage.createNote(note);
  });

  test('shows logged-out users the public landing state instead of notes', async ({ page }) => {
    await page.goto('.');

    await expect(page.getByRole('heading', { name: /welcome to notes app/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /^login$/i })).toBeVisible();
    await expect(page.getByTestId('open-register-view')).toBeVisible();
    await expect(page.getByTestId('add-new-note')).toHaveCount(0);
  });
});
