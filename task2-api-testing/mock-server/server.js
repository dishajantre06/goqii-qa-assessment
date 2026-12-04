/**
 * Mock of POST /api/v1/challenge/join, built from the assessment contract.
 * Plain Node.js, no dependencies. Exists only so the API tests can run.
 * Assumptions (not in the spec): 400 invalid payload, 403 userId != token owner,
 * 405 wrong method, challengeId 9999 simulates a server failure (500).
 */
const http = require('http');

const PORT = Number(process.env.MOCK_PORT) || 3000;
const ENDPOINT = '/api/v1/challenge/join';
const TOKENS = { 'token-user-1234': 1234, 'token-user-5678': 5678 };
const CHALLENGES = { 1001: { name: '30-Day Fitness Challenge' } };
const FAULT_CHALLENGE_ID = 9999;

let joined = new Set();

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};
const fail = (res, status, code, message) => send(res, status, { success: false, error: code, message });
const readBody = (req) =>
  new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => resolve(data));
  });
const isPositiveInt = (v) => Number.isInteger(v) && v > 0;

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, { status: 'ok' });
  if (req.method === 'POST' && req.url === '/__reset') {
    joined = new Set();
    return send(res, 200, { reset: true });
  }
  if (req.url !== ENDPOINT) return fail(res, 404, 'ROUTE_NOT_FOUND', 'Route not found');
  if (req.method !== 'POST') return fail(res, 405, 'METHOD_NOT_ALLOWED', 'Only POST is allowed');

  // 1. Authentication
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  const tokenUserId = TOKENS[token];
  if (!tokenUserId) return fail(res, 401, 'UNAUTHORIZED', 'Missing or invalid token');

  // 2. Payload validation
  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch {
    return fail(res, 400, 'BAD_REQUEST', 'Malformed JSON');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return fail(res, 400, 'BAD_REQUEST', 'Body must be a JSON object');
  }
  const { userId, challengeId } = body;
  if (!isPositiveInt(userId) || !isPositiveInt(challengeId)) {
    return fail(res, 400, 'VALIDATION_ERROR', 'userId and challengeId must be positive integers');
  }

  // 3. Authorization: users can only join for themselves
  if (userId !== tokenUserId) return fail(res, 403, 'FORBIDDEN', 'You can only join for your own account');

  // 4. Business rules
  if (challengeId === FAULT_CHALLENGE_ID) {
    return fail(res, 500, 'INTERNAL_ERROR', 'Something went wrong. Please try again later.');
  }
  if (!CHALLENGES[challengeId]) return fail(res, 404, 'CHALLENGE_NOT_FOUND', 'Challenge not found');

  const key = `${userId}:${challengeId}`;
  if (joined.has(key)) return fail(res, 409, 'ALREADY_JOINED', 'User has already joined this challenge');
  joined.add(key);

  return send(res, 200, {
    success: true,
    message: 'Joined challenge successfully',
    data: { userId, challengeId, status: 'JOINED', joinedAt: new Date().toISOString() },
  });
});

server.listen(PORT, () => console.log(`Mock API running on http://localhost:${PORT}`));
