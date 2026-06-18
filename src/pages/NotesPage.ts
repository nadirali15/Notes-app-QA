import { expect, Page } from '@playwright/test';
import { NoteInput } from '../utils/testData';

export class NotesPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/notes\/app/);
    await expect(this.page.getByTestId('add-new-note')).toBeVisible();
  }

  async createNote(note: NoteInput) {
    await this.page.getByTestId('add-new-note').click();
    await this.page.getByTestId('note-title').fill(note.title);
    await this.page.getByTestId('note-description').fill(note.description);
    await this.page.getByTestId('note-category').selectOption(note.category);
    await this.page.getByTestId('note-submit').click();
    await this.expectNoteVisible(note);
  }

  async expectNoteVisible(note: Pick<NoteInput, 'title' | 'description'>) {
    const card = this.page.getByTestId('note-card').filter({ hasText: note.title });
    await expect(card, `note card for ${note.title}`).toBeVisible();
    await expect(card).toContainText(note.description);
  }
}
