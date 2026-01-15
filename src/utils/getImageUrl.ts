import { environment } from "../environments/environment";

export function getImageUrl(path?: string) {
  if (!path) return "/no-image.png";
  if (path.startsWith("http")) return path;
  return `${environment.apiUrl}${path}`;
}
