import { APIRequestContext, expect } from '@playwright/test';

const JSON_PLACEHOLDER_BASE = 'https://jsonplaceholder.typicode.com';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async getUser(userId: number) {
    const response = await this.request.get(`${JSON_PLACEHOLDER_BASE}/users/${userId}`);
    await expect(response).toBeOK();
    return response.json();
  }

  async createPost(payload: { title: string; body: string; userId: number }) {
    const response = await this.request.post(`${JSON_PLACEHOLDER_BASE}/posts`, {
      data: payload,
    });
    await expect(response).toBeOK();
    return response.json();
  }

  async getPostsByUser(userId: number) {
    const response = await this.request.get(`${JSON_PLACEHOLDER_BASE}/posts`, {
      params: { userId: String(userId) },
    });
    await expect(response).toBeOK();
    return response.json();
  }
}
