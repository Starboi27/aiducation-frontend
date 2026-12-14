const configuredApiUrl = process.env.REACT_APP_API_URL?.trim();
const mockOverride = process.env.REACT_APP_USE_MOCK;

export const mockEnabled = mockOverride === 'true' ||
  (mockOverride !== 'false' && process.env.NODE_ENV === 'production' && !configuredApiUrl);
export const apiBaseUrl = (configuredApiUrl || 'http://bbasung.iptime.org:8080').replace(/\/+$/, '');
