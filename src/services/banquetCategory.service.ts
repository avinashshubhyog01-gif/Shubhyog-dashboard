import { environment } from "../environments/environment";

/* ---------------- BASE URL ---------------- */
const BASE_URL = `${environment.apiUrl}/api/admin/banquet-categories`;

/* ---------------- TYPES ---------------- */
export type BanquetCategory = {
  _id: string;
  name: string;
  status: boolean;
  createdAt: string;
};

export type PaginatedResponse = {
  data: BanquetCategory[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

/* ---------------- TOKEN HELPER ---------------- */
function getAuthHeaders() {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

/* ---------------- FETCH HELPER ---------------- */
async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "API Error");
  }

  return data;
}

/* ---------------- API METHODS ---------------- */

export const fetchCategories = (page = 1, limit = 10) =>
  request<PaginatedResponse>(
    `${BASE_URL}?page=${page}&limit=${limit}`,
    { method: "GET" }
  );

export const createCategory = (payload: {
  name: string;
  status: boolean;
}) =>
  request<BanquetCategory>(BASE_URL, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateCategory = (
  id: string,
  payload: { name: string; status: boolean }
) =>
  request<BanquetCategory>(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const toggleCategoryStatus = (id: string) =>
  request<BanquetCategory>(`${BASE_URL}/${id}/status`, {
    method: "PATCH",
  });

export const deleteCategory = (id: string) =>
  request<{ message: string }>(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
