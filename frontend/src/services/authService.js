import { apiRequest } from './api';
import { API_PATHS } from '../utils/apiPaths';

export const registerUser = (payload) =>
  apiRequest(API_PATHS.AUTH.REGISTER, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const loginUser = (payload) =>
  apiRequest(API_PATHS.AUTH.LOGIN, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const getUserProfile = () => apiRequest(API_PATHS.AUTH.PROFILE);

export const updateUserProfile = (payload) =>
  apiRequest(API_PATHS.AUTH.PROFILE, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
