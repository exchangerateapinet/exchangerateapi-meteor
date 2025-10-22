import { ExchangeRateApiClient } from '@exchangerateapinet/exchangerateapi-js';

// Simple re-export for Meteor apps to use on the server
export function createClient(apiKey, baseUrl) {
  return new ExchangeRateApiClient({ apiKey, baseUrl });
}


