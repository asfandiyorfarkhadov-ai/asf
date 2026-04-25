import { apiClient } from './client';
function langFromI18n(i18nLang) {
  return i18nLang?.startsWith('en') ? 'en-US' : 'tr-TR';
}
export const contentApi = {
  search: async (q, type, language, page = 1) => {
    const { data } = await apiClient.get('/content/search', {
      params: { q, type, language, page },
    });
    return data;
  },
  trending: async (type, window, language) => {
    const { data } = await apiClient.get('/content/trending', {
      params: { type, window, language },
    });
    return data;
  },
  popular: async (type, language, page = 1) => {
    const { data } = await apiClient.get('/content/popular', {
      params: { type, language, page },
    });
    return data;
  },
  upcoming: async (language, page = 1) => {
    const { data } = await apiClient.get('/content/upcoming', {
      params: { language, page },
    });
    return data;
  },
  discover: async (filters) => {
    const { data } = await apiClient.get('/content/discover', {
      params: { type: 'movie', page: 1, language: 'tr-TR', sortBy: 'popularity.desc', ...filters },
    });
    return data;
  },
  detail: async (type, tmdbId, language) => {
    const { data } = await apiClient.get(`/content/${type}/${tmdbId}`, {
      params: { language },
    });
    return data;
  },
  genres: async (type, language) => {
    const { data } = await apiClient.get('/content/genres', {
      params: { type, language },
    });
    return data;
  },
};
export { langFromI18n };
