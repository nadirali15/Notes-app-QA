import { APIRequestContext, expect } from '@playwright/test';
import { env } from '../config/env';
import { NoteInput, TestUser } from '../utils/testData';

export type Note = NoteInput & {
  id: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
  user_id: string;
};

type ApiEnvelope<T> = {
  success: boolean;
  status: number;
  message: string;
  data: T;
};

function form(data: Record<string, string | boolean>): URLSearchParams {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(data)) {
    body.set(key, String(value));
  }
  return body;
}

export class NotesApi {
  constructor(private readonly request: APIRequestContext) {}

  async register(user: TestUser) {
    const response = await this.request.post(`${env.apiBaseUrl}/users/register`, {
      form: user,
    });
    const body = (await response.json()) as ApiEnvelope<{ id: string; name: string; email: string }>;
    expect(response.status(), body.message).toBe(201);
    expect(body).toMatchObject({
      success: true,
      status: 201,
      data: {
        name: user.name,
        email: user.email,
      },
    });
    return body.data;
  }

  async login(user: Pick<TestUser, 'email' | 'password'>): Promise<string> {
    const response = await this.request.post(`${env.apiBaseUrl}/users/login`, {
      form: user,
    });
    const body = (await response.json()) as ApiEnvelope<{ token: string; email: string }>;
    expect(response.status(), body.message).toBe(200);
    expect(body.data.email).toBe(user.email);
    expect(body.data.token).toEqual(expect.any(String));
    return body.data.token;
  }

  async createAuthenticatedUser(user: TestUser): Promise<string> {
    await this.register(user);
    return this.login(user);
  }

  async createNote(token: string, note: NoteInput): Promise<Note> {
    const response = await this.request.post(`${env.apiBaseUrl}/notes`, {
      headers: { 'x-auth-token': token },
      form: note,
    });
    const body = (await response.json()) as ApiEnvelope<Note>;
    expect(response.status(), body.message).toBe(200);
    expect(body).toMatchObject({
      success: true,
      data: {
        title: note.title,
        description: note.description,
        category: note.category,
        completed: false,
      },
    });
    return body.data;
  }

  async getNotes(token: string): Promise<Note[]> {
    const response = await this.request.get(`${env.apiBaseUrl}/notes`, {
      headers: { 'x-auth-token': token },
    });
    const body = (await response.json()) as ApiEnvelope<Note[]>;
    expect(response.status(), body.message).toBe(200);
    expect(Array.isArray(body.data)).toBe(true);
    return body.data;
  }

  async getNote(token: string, id: string): Promise<Note> {
    const response = await this.request.get(`${env.apiBaseUrl}/notes/${id}`, {
      headers: { 'x-auth-token': token },
    });
    const body = (await response.json()) as ApiEnvelope<Note>;
    expect(response.status(), body.message).toBe(200);
    return body.data;
  }

  async updateNote(token: string, id: string, note: NoteInput & { completed: boolean }): Promise<Note> {
    const response = await this.request.put(`${env.apiBaseUrl}/notes/${id}`, {
      headers: { 'x-auth-token': token },
      form: note,
    });
    const body = (await response.json()) as ApiEnvelope<Note>;
    expect(response.status(), body.message).toBe(200);
    expect(body.data).toMatchObject(note);
    return body.data;
  }

  async deleteNote(token: string, id: string): Promise<void> {
    const response = await this.request.delete(`${env.apiBaseUrl}/notes/${id}`, {
      headers: { 'x-auth-token': token },
    });
    expect(response.status()).toBe(200);
  }

  async rawCreateNoteWithoutToken(note: Partial<NoteInput>) {
    return this.request.post(`${env.apiBaseUrl}/notes`, {
      form: note,
    });
  }

  async rawCreateNote(token: string, note: Record<string, string>) {
    return this.request.post(`${env.apiBaseUrl}/notes`, {
      headers: { 'x-auth-token': token },
      data: form(note),
    });
  }
}
