const { test, expect } = require('@playwright/test');
const { TOKENS, IDS } = require('../utils/testData');
const { joinChallenge } = require('../utils/apiClient');

const valid = { userId: IDS.user, challengeId: IDS.challenge };

test.describe('POST /api/v1/challenge/join', () => {
  test.beforeEach(async ({ request }) => {
    await request.post('/__reset'); // every test starts with clean data
  });

  test.describe('Positive', () => {
    test('API-01 valid user joins active challenge -> 200', async ({ request }) => {
      const { response, body, ms } = await joinChallenge(request, valid);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('application/json');
      expect(body).toMatchObject({
        success: true,
        data: { userId: IDS.user, challengeId: IDS.challenge, status: 'JOINED' },
      });
      expect(Number.isNaN(Date.parse(body.data.joinedAt))).toBe(false);
      expect(ms).toBeLessThan(1000);
    });

    test('API-02 different user can join same challenge -> 200', async ({ request }) => {
      await joinChallenge(request, valid);
      const { response } = await joinChallenge(
        request,
        { userId: IDS.otherUser, challengeId: IDS.challenge },
        { token: TOKENS.user5678 }
      );
      expect(response.status()).toBe(200);
    });
  });

  test.describe('Authentication (401)', () => {
    test('API-03 missing token -> 401', async ({ request }) => {
      const { response, body } = await joinChallenge(request, valid, { token: null });
      expect(response.status()).toBe(401);
      expect(body.error).toBe('UNAUTHORIZED');
    });

    test('API-04 invalid token -> 401', async ({ request }) => {
      const { response } = await joinChallenge(request, valid, { token: TOKENS.invalid });
      expect(response.status()).toBe(401);
    });

    test('API-05 wrong auth scheme (Basic) -> 401', async ({ request }) => {
      const { response } = await joinChallenge(request, valid, { authHeader: 'Basic dXNlcjpwYXNz' });
      expect(response.status()).toBe(401);
    });
  });

  test.describe('Business rules (404 / 409 / 500)', () => {
    test('API-06 non-existent challenge -> 404', async ({ request }) => {
      const { response, body } = await joinChallenge(request, { userId: IDS.user, challengeId: IDS.missingChallenge });
      expect(response.status()).toBe(404);
      expect(body.error).toBe('CHALLENGE_NOT_FOUND');
    });

    test('API-07 joining twice -> 409', async ({ request }) => {
      await joinChallenge(request, valid);
      const { response, body } = await joinChallenge(request, valid);
      expect(response.status()).toBe(409);
      expect(body.error).toBe('ALREADY_JOINED');
    });

    test('API-08 server failure -> 500 without leaking internals', async ({ request }) => {
      const { response, body } = await joinChallenge(request, { userId: IDS.user, challengeId: IDS.faultChallenge });
      expect(response.status()).toBe(500);
      expect(JSON.stringify(body)).not.toMatch(/stack|exception|sql|at \w+ \(/i);
    });
  });

  test.describe('Validation (400) - data driven', () => {
    const invalidPayloads = [
      ['missing userId', { challengeId: 1001 }],
      ['missing challengeId', { userId: 1234 }],
      ['empty object', {}],
      ['userId as string', { userId: '1234', challengeId: 1001 }],
      ['challengeId as string', { userId: 1234, challengeId: '1001' }],
      ['userId = 0', { userId: 0, challengeId: 1001 }],
      ['negative challengeId', { userId: 1234, challengeId: -1 }],
      ['decimal userId', { userId: 1234.5, challengeId: 1001 }],
      ['null values', { userId: null, challengeId: null }],
      ['array body', [{ userId: 1234, challengeId: 1001 }]],
      ['malformed JSON', '{"userId":1234,"challengeId":'],
    ];

    invalidPayloads.forEach(([name, payload], i) => {
      test(`API-${String(9 + i).padStart(2, '0')} ${name} -> 400`, async ({ request }) => {
        const { response } = await joinChallenge(request, payload);
        expect(response.status()).toBe(400);
      });
    });
  });

  test.describe('Security', () => {
    test('API-20 IDOR: join on behalf of another user -> 403', async ({ request }) => {
      const { response } = await joinChallenge(request, { userId: IDS.otherUser, challengeId: IDS.challenge });
      expect(response.status()).toBe(403);
    });

    test('API-21 SQL injection in challengeId is rejected, not 500', async ({ request }) => {
      const { response } = await joinChallenge(request, { userId: IDS.user, challengeId: '1001 OR 1=1' });
      expect(response.status()).toBe(400);
    });

    test('API-22 wrong HTTP method (GET) -> 405', async ({ request }) => {
      const { response } = await joinChallenge(request, undefined, { method: 'get' });
      expect(response.status()).toBe(405);
    });

    test('API-23 concurrent duplicate joins create only one enrolment', async ({ request }) => {
      const results = await Promise.all(Array.from({ length: 5 }, () => joinChallenge(request, valid)));
      const statuses = results.map((r) => r.response.status());
      expect(statuses.filter((s) => s === 200)).toHaveLength(1);
      expect(statuses.filter((s) => s === 409)).toHaveLength(4);
    });
  });
});
