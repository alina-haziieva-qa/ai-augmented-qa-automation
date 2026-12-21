// Test data factory: a valid booking with unique names; override any field per test.
function uniqueSuffix() {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

function aBooking(overrides = {}) {
  const suffix = uniqueSuffix();
  return {
    firstname: `Auto${suffix}`,
    lastname: `Test${suffix}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

module.exports = { aBooking };
