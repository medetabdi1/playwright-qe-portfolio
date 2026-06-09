import { test, expect } from '@playwright/test';
import { ApiClient } from '../../utils/apiClient';

test.describe('JSONPlaceholder API', () => {
  test('GET user returns expected profile data', async ({ request }) => {
    const api = new ApiClient(request);
    const user = await api.getUser(1);

    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.email).toContain('@');
    expect(user.address.city).toBeTruthy();
  });

  test('POST creates a new post', async ({ request }) => {
    const api = new ApiClient(request);
    const payload = {
      title: 'QA automation portfolio test',
      body: 'API validation with Playwright request context',
      userId: 1,
    };

    const created = await api.createPost(payload);

    expect(created.id).toBeTruthy();
    expect(created.title).toBe(payload.title);
    expect(created.body).toBe(payload.body);
    expect(created.userId).toBe(payload.userId);
  });

  test('GET posts filtered by userId', async ({ request }) => {
    const api = new ApiClient(request);
    const posts = await api.getPostsByUser(1);

    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });
});
