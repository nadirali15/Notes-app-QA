import { test, expect } from '../../src/fixtures/test';
import { makeNote } from '../../src/utils/testData';

test.describe('Notes API', () => {
  test('registers a user, creates a note, then fetches it by id', async ({ notesApi, authToken }) => {
    const note = makeNote();

    const created = await notesApi.createNote(authToken, note);
    const fetched = await notesApi.getNote(authToken, created.id);

    expect(fetched).toMatchObject({
      id: created.id,
      title: note.title,
      description: note.description,
      category: note.category,
      completed: false,
    });
    expect(fetched.created_at).toEqual(expect.any(String));
    expect(fetched.user_id).toEqual(expect.any(String));
  });

  test('updates a note and reflects the change in a later GET', async ({ notesApi, authToken }) => {
    const created = await notesApi.createNote(authToken, makeNote({ category: 'Home' }));
    const update = {
      ...makeNote({
        title: `${created.title} updated`,
        description: 'Updated after quote owner changed.',
        category: 'Personal',
      }),
      completed: true,
    } as const;

    await notesApi.updateNote(authToken, created.id, update);
    const fetched = await notesApi.getNote(authToken, created.id);

    expect(fetched).toMatchObject(update);
  });

  test('rejects creating a note without an auth token', async ({ notesApi }) => {
    const response = await notesApi.rawCreateNoteWithoutToken(makeNote());
    const body = await response.json();

    expect(response.status()).toBe(401);
    expect(body).toMatchObject({
      success: false,
      status: 401,
    });
    expect(body.message).toMatch(/unauthorized|token/i);
  });

  test('rejects unsupported note categories', async ({ notesApi, authToken }) => {
    const response = await notesApi.rawCreateNote(authToken, {
      title: 'Invalid category check',
      description: 'Category validation should protect downstream filters.',
      category: 'Carrier',
    });
    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body).toMatchObject({
      success: false,
      status: 400,
    });
    expect(body.message).toEqual(expect.any(String));
  });
});
