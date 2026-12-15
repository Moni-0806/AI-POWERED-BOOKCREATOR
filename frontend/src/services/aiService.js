import { apiRequest } from './api';
import { API_PATHS } from '../utils/apiPaths';

export const generateBookOutline = (payload) =>
  apiRequest(API_PATHS.AI.GENERATE_OUTLINE, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const generateChapter = (payload) =>
  apiRequest(API_PATHS.AI.GENERATE_CHAPTER, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
