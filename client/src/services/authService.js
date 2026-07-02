import { apiRequest } from './apiClient.js';

export function loginUser(credentials) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
}

export function logoutUser(token) {
  return apiRequest('/auth/logout', {
    method: 'POST',
    token
  });
}
