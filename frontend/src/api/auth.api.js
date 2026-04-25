import { apiClient } from './client';
export async function register(input) {
  const { data } = await apiClient.post('/auth/register', input);
  return data;
}
export async function login(identifier, password) {
  const { data } = await apiClient.post('/auth/login', {
    identifier,
    password,
  });
  return data;
}
export async function logout(refreshToken) {
  await apiClient.post('/auth/logout', { refreshToken });
}
export async function me() {
  const { data } = await apiClient.get('/auth/me');
  return data;
}
