import { apiClient } from './client';
export const usersApi = {
  me: async () => {
    const { data } = await apiClient.get('/users/me');
    return data;
  },
  updateMe: async (input) => {
    const { data } = await apiClient.patch('/users/me', input);
    return data;
  },
};
