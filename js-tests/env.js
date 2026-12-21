// Loads settings from .env (locally) or from environment variables (CI)
// and fails fast with a clear message if something is missing.
require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true });

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}

module.exports = {
  orange: {
    baseUrl: process.env.ORANGE_BASE_URL || 'https://opensource-demo.orangehrmlive.com',
    get user() { return required('ORANGE_USER'); },
    get password() { return required('ORANGE_PASSWORD'); },
  },
  booker: {
    baseUrl: process.env.BOOKER_BASE_URL || 'https://restful-booker.herokuapp.com',
    get user() { return required('BOOKER_USER'); },
    get password() { return required('BOOKER_PASSWORD'); },
  },
};
