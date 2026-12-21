// Restful-booker: booking CRUD and negative checks.
// Checklist: docs/test-design/checklist.md (API-BOOK-*, API-NEG-*)
const api = require('./client');
const { aBooking } = require('./testData');

let token;
const createdIds = []; // every booking a test creates is deleted in afterAll

async function createBooking(overrides) {
  const res = await api.createBooking(aBooking(overrides));
  if (res.status !== 200) throw new Error(`Setup failed: create returned ${res.status}`);
  createdIds.push(res.data.bookingid);
  return res.data;
}

beforeAll(async () => {
  token = await api.getToken();
});

afterAll(async () => {
  await Promise.all(createdIds.map((id) => api.deleteBooking(id, token)));
});

describe('Booking CRUD', () => {
  test('[API-BOOK-01] create returns an id and echoes the data', async () => {
    const booking = aBooking();

    const res = await api.createBooking(booking);
    if (res.data?.bookingid) createdIds.push(res.data.bookingid);

    expect(res.status).toBe(200);
    expect(res.data.bookingid).toEqual(expect.any(Number));
    expect(res.data.booking).toEqual(booking);
  });

  test('[API-BOOK-02] get by id returns the same data', async () => {
    const { bookingid, booking } = await createBooking();

    const res = await api.getBooking(bookingid);

    expect(res.status).toBe(200);
    expect(res.data).toEqual(booking);
  });

  test('[API-BOOK-03] search by firstname + lastname finds the booking', async () => {
    const { bookingid, booking } = await createBooking();

    const res = await api.listBookings({ firstname: booking.firstname, lastname: booking.lastname });

    expect(res.status).toBe(200);
    expect(res.data).toContainEqual({ bookingid });
  });

  test('[API-BOOK-04] PUT with token replaces the booking', async () => {
    const { bookingid } = await createBooking();
    const replacement = aBooking({ totalprice: 999, depositpaid: false, additionalneeds: 'Late checkout' });

    const res = await api.updateBooking(bookingid, replacement, token);

    expect(res.status).toBe(200);
    expect(res.data).toEqual(replacement);
    expect((await api.getBooking(bookingid)).data).toEqual(replacement);
  });

  test('[API-BOOK-05] PATCH with token changes only the given fields', async () => {
    const { bookingid, booking } = await createBooking();

    const res = await api.patchBooking(bookingid, { totalprice: 42 }, token);

    expect(res.status).toBe(200);
    expect(res.data).toEqual({ ...booking, totalprice: 42 });
  });

  test('[API-BOOK-06] DELETE with token removes the booking (201 is a documented quirk)', async () => {
    const { bookingid } = await createBooking();

    const res = await api.deleteBooking(bookingid, token);

    expect(res.status).toBe(201);
    expect((await api.getBooking(bookingid)).status).toBe(404);
  });
});

describe('Negative checks', () => {
  test('[API-NEG-01] PUT, PATCH and DELETE without a token return 403', async () => {
    const { bookingid, booking } = await createBooking();

    expect((await api.updateBooking(bookingid, booking)).status).toBe(403);
    expect((await api.patchBooking(bookingid, { totalprice: 1 })).status).toBe(403);
    expect((await api.deleteBooking(bookingid)).status).toBe(403);
    expect((await api.getBooking(bookingid)).data).toEqual(booking); // nothing changed
  });

  test('[API-NEG-01a] an invalid token is rejected with 403', async () => {
    const { bookingid } = await createBooking();
    expect((await api.deleteBooking(bookingid, 'not-a-real-token')).status).toBe(403);
  });

  test('[API-NEG-02] GET a non-existent id returns 404', async () => {
    const res = await api.getBooking(999999999);
    expect(res.status).toBe(404);
  });

  // Known bugs: see docs/requirements/restful-booker.md. test.failing = expected failure.
  test.failing('[API-NEG-03] create with missing required fields returns 400 (BUG-API-02)', async () => {
    const res = await api.createBooking({ firstname: 'OnlyFirstName' });
    if (res.data?.bookingid) createdIds.push(res.data.bookingid);
    expect(res.status).toBe(400);
  });

  test.failing('[API-NEG-04] checkout before checkin returns 400 (BUG-API-03)', async () => {
    const res = await api.createBooking(aBooking({ bookingdates: { checkin: '2027-05-10', checkout: '2027-05-01' } }));
    if (res.data?.bookingid) createdIds.push(res.data.bookingid);
    expect(res.status).toBe(400);
  });

  test.failing('[API-NEG-05] negative totalprice returns 400 (BUG-API-04)', async () => {
    const res = await api.createBooking(aBooking({ totalprice: -5 }));
    if (res.data?.bookingid) createdIds.push(res.data.bookingid);
    expect(res.status).toBe(400);
  });

  test.failing('[API-NEG-06] DELETE a non-existent id returns 404 (BUG-API-06)', async () => {
    const res = await api.deleteBooking(999999999, token);
    expect(res.status).toBe(404);
  });
});
