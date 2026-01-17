import { environment } from "../environments/environment";

export async function authFetch(
  url: string,
  options: RequestInit = {}
) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    localStorage.removeItem("authToken");
    window.location.href = "/login";
    throw new Error("AUTH_MISSING");
  }

  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401 || res.status === 403) {
    // 🔥 hard logout on invalid / expired token
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
    throw new Error("AUTH_EXPIRED");
  }

  return res;
}
