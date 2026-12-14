export const mockEnabled = process.env.REACT_APP_USE_MOCK === 'true';
export const apiBaseUrl = (process.env.REACT_APP_API_URL ?? 'http://bbasung.iptime.org:8080').replace(/\/+$/, '');
