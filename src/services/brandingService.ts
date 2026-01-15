import { environment } from "../environments/environment";

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("authToken");
  if (!token) throw new Error("AUTH_MISSING");

  return {
    Authorization: `Bearer ${token}`,
  };
}

/* ================= GET BRANDING ================= */
export async function fetchBranding() {
  const res = await fetch(`${environment.apiUrl}/api/branding`, {
    headers: getAuthHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch branding");
  }

  return res.json();
}

/* ================= UPDATE BRANDING ================= */
export async function updateBranding(formData: FormData) {
  const res = await fetch(`${environment.apiUrl}/api/branding`, {
    method: "PUT",
    headers: getAuthHeaders(), // ❗ DO NOT set Content-Type
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to update branding");
  }

  return res.json();
}
