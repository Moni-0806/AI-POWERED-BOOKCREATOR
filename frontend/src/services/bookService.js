import { API_BASE_URL, API_PATHS } from '../utils/apiPaths';
import { apiRequest } from './api';

export const fetchBooks = () => apiRequest(API_PATHS.BOOKS.BASE);

export const fetchBookById = (id) => apiRequest(API_PATHS.BOOKS.BY_ID(id));

export const createBook = (payload) =>
  apiRequest(API_PATHS.BOOKS.BASE, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateBook = (id, payload) =>
  apiRequest(API_PATHS.BOOKS.BY_ID(id), {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const deleteBook = (id) =>
  apiRequest(API_PATHS.BOOKS.BY_ID(id), {
    method: 'DELETE',
  });

export async function uploadBookCover(id, file) {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('coverImage', file);

  const response = await fetch(`${API_BASE_URL}${API_PATHS.BOOKS.COVER(id)}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Upload failed (${response.status})`);
  }

  return response.json();
}

async function downloadExport(endpoint, fallbackFilename) {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || `Export failed (${response.status})`);
  }

  const blob = await response.blob();
  const disposition = response.headers.get('Content-Disposition') || '';
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename = match ? match[1] : fallbackFilename;

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

export const exportBookAsPdf = (id, title = 'book') =>
  downloadExport(API_PATHS.EXPORT.PDF(id), `${title}.pdf`);

export const exportBookAsDocx = (id, title = 'book') =>
  downloadExport(API_PATHS.EXPORT.DOCX(id), `${title}.docx`);
