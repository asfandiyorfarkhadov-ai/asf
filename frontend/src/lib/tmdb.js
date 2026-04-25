const IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE ?? 'https://image.tmdb.org/t/p';
export function poster(path, size = 'w342') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}
export function backdrop(path, size = 'w1280') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}
export function profile(path, size = 'w185') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}
export function youtubeEmbed(key) {
  return `https://www.youtube.com/embed/${key}`;
}
export function youtubeThumb(key) {
  return `https://img.youtube.com/vi/${key}/hqdefault.jpg`;
}
