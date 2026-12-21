// Restful-booker: health check and authentication.
// Checklist: docs/test-design/checklist.md (API-HEALTH-*, API-AUTH-*)
const api = require('./client');
const env = require('../env');

describe('Health check', () => {
  test('[API-HEALTH-01] GET /ping returns 201 (documented quirk)', async () => {
    const res = await api.ping();
    expect(res.status).toBe(201);
  });
});

describe('Auth', () => {
  test('[API-AUTH-01] valid credentials return a token', async () => {
    const res = await api.auth(env.booker.user, env.booker.password);

    expect(res.status).toBe(200);
    expect(typeof res.data.token).toBe('string');
    expect(res.data.token.length).toBeGreaterThan(0);
  });

  // Known bug BUG-API-01 (docs/requirements/restful-booker.md): returns 200 + "Bad credentials".
  // test.failing passes while the bug exists and fails once it is fixed: then remove ".failing".
  test.failing('[API-AUTH-02] wrong password returns 401 (BUG-API-01)', async () => {
    const res = await api.auth(env.booker.user, 'wrong-password');
    expect(res.status).toBe(401);
  });

  test('[API-AUTH-02a] wrong password does not return a token', async () => {
    const res = await api.auth(env.booker.user, 'wrong-password');

    expect(res.data.token).toBeUndefined();
    expect(res.data.reason).toBe('Bad credentials');
  });
});
