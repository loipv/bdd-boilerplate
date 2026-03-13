/**
 * Centralized Configuration Manager
 * 
 * Centralizing process.env calls allows us to provide fallbacks,
 * cast strings to numbers/booleans, and keep typing strict across
 * all step definitions without scattering `process.env` throughout the code.
 */

export const config = {
  // API URL logic: Fallback to a safe demo API if user forgets .env
  apiBaseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',

  // Web URL logic
  webBaseUrl: process.env.WEB_BASE_URL || 'https://example.com',

  // Mock Service logic
  mockPaymentUrl: process.env.MOCK_PAYMENT_URL || 'https://api.payment-gateway.com',

  // Other environment overrides
  timeoutOverride: process.env.TEST_TIMEOUT ? parseInt(process.env.TEST_TIMEOUT, 10) : 60000
};
