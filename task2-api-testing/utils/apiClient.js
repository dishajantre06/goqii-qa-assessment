const { test } = require('@playwright/test');
const { TOKENS } = require('./testData');

const ENDPOINT = '/api/v1/challenge/join';

/** Calls the join endpoint and attaches the request/response to the HTML report. */
async function joinChallenge(request, payload, { token = TOKENS.user1234, authHeader, method = 'post' } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (authHeader) headers.Authorization = authHeader;
  else if (token) headers.Authorization = `Bearer ${token}`;

  const start = Date.now();
  const response = await request[method](ENDPOINT, { headers, data: payload });
  const ms = Date.now() - start;

  const text = await response.text();
  let body;
  try { body = JSON.parse(text); } catch { body = text; }

  await test.info().attach(`${method.toUpperCase()} ${ENDPOINT} -> ${response.status()}`, {
    contentType: 'application/json',
    body: JSON.stringify(
      {
        request: { headers: { ...headers, Authorization: headers.Authorization ? '***masked***' : undefined }, payload },
        response: { status: response.status(), timeMs: ms, body },
      },
      null,
      2
    ),
  });

  return { response, body, ms };
}

module.exports = { joinChallenge, ENDPOINT };
