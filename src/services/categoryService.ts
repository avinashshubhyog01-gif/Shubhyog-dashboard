import { environment } from "../environments/environment";

/* ================= TYPES ================= */

export type CategoryDTO = {
  id: string;
  name: string;
  status: boolean;
};

/* ================= AUTH HELPERS ================= */

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("AUTH_MISSING");
  }

  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/json",
  };
}

function handleAuthError(status: number) {
  // ONLY logout if token is invalid
  if (status === 401) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
  }

  // 403 = permission issue → DO NOT LOGOUT
  if (status === 403) {
    throw new Error("FORBIDDEN");
  }
}


/* ================= GET ================= */

export async function fetchCategories(params: {
  page: number;
  limit: number;
}) {
  const query = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
  });

  let res: Response;

  try {
    res = await fetch(
      `${environment.apiUrl}/api/categories?${query}`,
      {
        headers: getAuthHeaders(),
      }
    );
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("FETCH CATEGORIES ERROR:", text);

    throw new Error(text || "Failed to fetch categories");
  }

  return res.json(); // { data, pagination }
}

/* ================= CREATE ================= */

export async function createCategory(payload: {
  name: string;
  status: boolean;
}) {
  let res: Response;

  try {
    res = await fetch(`${environment.apiUrl}/api/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("CREATE CATEGORY ERROR:", text);

    throw new Error(text || "Failed to create category");
  }

  return res.json();
}

/* ================= UPDATE ================= */

export async function updateCategory(
  id: string,
  payload: { name: string; status: boolean }
) {
  let res: Response;

  try {
    res = await fetch(
      `${environment.apiUrl}/api/categories/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(payload),
      }
    );
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("UPDATE CATEGORY ERROR:", text);

    throw new Error(text || "Failed to update category");
  }

  return res.json();
}

/* ================= TOGGLE STATUS ================= */

export async function updateCategoryStatus(
  id: string,
  status: boolean
) {
  let res: Response;

  try {
    res = await fetch(
      `${environment.apiUrl}/api/categories/${id}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ status }),
      }
    );
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("UPDATE CATEGORY STATUS ERROR:", text);

    throw new Error(text || "Failed to update status");
  }

  return res.json();
}

/* ================= DELETE ================= */

export async function deleteCategory(id: string) {
  let res: Response;

  try {
    res = await fetch(
      `${environment.apiUrl}/api/categories/${id}`,
      {
        method: "DELETE",
        headers: getAuthHeaders(),
      }
    );
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("DELETE CATEGORY ERROR:", text);

    throw new Error(text || "Failed to delete category");
  }

  return res.json();
}
