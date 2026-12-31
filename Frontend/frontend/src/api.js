export const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  'http://localhost:5000';

export const TOKEN_STORAGE_KEY = 'skillup_token';
export const ROLE_STORAGE_KEY = 'skillup_role';
export const USER_ID_STORAGE_KEY = 'skillup_user_id';
