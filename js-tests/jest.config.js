// Jest settings for the Restful-booker API tests.
module.exports = {
  testMatch: ['<rootDir>/api/**/*.test.js'],
  testEnvironment: 'node',
  testTimeout: 30_000, // the public API is sometimes slow to wake up
  verbose: true,
};
