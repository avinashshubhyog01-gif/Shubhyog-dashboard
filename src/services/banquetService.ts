import { environment } from "../environments/environment";

/* ---------------- TYPES ---------------- */
// src/services/banquetService.ts

export type Banquet = {
  _id: string;
  owner: string;
  phone: string;
  email: string;
  venue: string;
  status: "Approved" | "Pending" | "Reject";
  avatar?: string;
};


export type FetchBanquetsParams = {
  page?: number;
  limit?: number;
  search?: string;
  tab?: "All" | "Active" | "New";
  status?: "All" | "Approved" | "Pending" | "Reject";
};

/* ---------------- FETCH BANQUETS ---------------- */
export async function fetchBanquets(params: FetchBanquetsParams) {
  const token = localStorage.getItem("authToken");
  if (!token) throw new Error("Authentication token not found");

  const query = new URLSearchParams();

  if (params.page) query.append("page", String(params.page));
  if (params.limit) query.append("limit", String(params.limit));
  if (params.search) query.append("search", params.search);
  if (params.tab) query.append("tab", params.tab);
  if (params.status && params.status !== "All")
    query.append("status", params.status);

  const res = await fetch(
    `${environment.apiUrl}/api/banquets?${query.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch banquets");

  return data;
}

/* ---------------- UPDATE STATUS ---------------- */
export async function updateBanquetStatus(
  id: string,
  status: Banquet["status"]
) {
  const token = localStorage.getItem("authToken");
  if (!token) throw new Error("Authentication token not found");

  const res = await fetch(
    `${environment.apiUrl}/api/banquets/${id}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update status");

  return data;
}
