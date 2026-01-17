import { environment } from "../environments/environment";

/* ================= TYPES ================= */

export type BannerStatus = "Active" | "Scheduled" | "Inactive";

export type BannerDTO = {
  _id: string;
  image: string;
  placement: string;
  status: BannerStatus;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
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


/* ================= FETCH BANNERS ================= */

export async function fetchBanners(params: {
  page: number;
  limit: number;
  status?: BannerStatus;
}) {
  const query = new URLSearchParams(
  Object.entries(params)
    .filter(([, v]) => v !== undefined && String(v).trim() !== "")
    .reduce((acc, [k, v]) => {
      acc[k] = String(v);
      return acc;
    }, {} as Record<string, string>)
).toString();


  let res: Response;

  try {
    res = await fetch(`${environment.apiUrl}/api/banners?${query}`, {
      headers: getAuthHeaders(),
    });
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("FETCH BANNERS ERROR:", text);

    throw new Error(text || "Failed to fetch banners");
  }

  return res.json();
}

/* ================= CREATE BANNER ================= */

export async function createBanner(formData: FormData) {
  let res: Response;

  try {
    res = await fetch(`${environment.apiUrl}/api/banners`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData, // ❗ browser sets multipart boundary
    });
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    let errorMessage = "Failed to create banner";
    try {
      const data = await res.json();
      errorMessage = data?.message || errorMessage;
    } catch {
      const text = await res.text();
      if (text) errorMessage = text;
    }

    throw new Error(errorMessage);
  }

  return res.json();
}

/* ================= UPDATE STATUS ================= */

export async function updateBannerStatus(
  id: string,
  status: BannerStatus
) {
  let res: Response;

  try {
    res = await fetch(
      `${environment.apiUrl}/api/banners/${id}/status`,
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
    console.error("UPDATE BANNER STATUS ERROR:", text);

    throw new Error(text || "Failed to update banner status");
  }

  return res.json();
}

/* ================= DELETE BANNER ================= */

export async function deleteBanner(id: string) {
  let res: Response;

  try {
    res = await fetch(`${environment.apiUrl}/api/banners/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("DELETE BANNER ERROR:", text);

    throw new Error(text || "Failed to delete banner");
  }

  return res.json();
}
