import { environment } from "../environments/environment";

/**
 * Normalizes backend image paths safely
 * Works even if environment.imageApiUrl is wrong
 */
export function resolveImageUrl(path?: string | null) {
  if (!path) return "";

  // If backend already sent full URL
  if (path.startsWith("http")) return path;

  // Always force backend uploads path
  return `${environment.apiUrl}${path}`;
}
