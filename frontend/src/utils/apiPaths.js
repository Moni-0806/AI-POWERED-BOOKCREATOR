export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

export const getAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${API_ORIGIN}${path.startsWith('/') ? '' : '/'}${path}`;
};

export const API_PATHS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    PROFILE: '/auth/profile',
  },
  BOOKS: {
    BASE: '/books',
    BY_ID: (id) => `/books/${id}`,
    COVER: (id) => `/books/${id}/cover`,
  },
  AI: {
    GENERATE_OUTLINE: '/ai/generate-outline',
    GENERATE_CHAPTER: '/ai/generate-chapter',
  },
  EXPORT: {
    PDF: (id) => `/export/${id}/pdf`,
    DOCX: (id) => `/export/${id}/docx`,
  },
};
