// src/services/accountService.ts
import { environment } from "../environments/environment";

export type FetchAccountsParams = {
  role?: "vendor" | "customer";
  status?: "Active" | "Suspend";
  search?: string;
  page?: number;
  limit?: number;
};

/* ---------------- FETCH ACCOUNTS ---------------- */
export async function fetchAccounts(params: FetchAccountsParams) {
  const token = localStorage.getItem("authToken");
  if (!token) {
    throw new Error("Authentication token not found");
  }

  // remove undefined / empty params
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([_, value]) => value !== undefined && value !== ""
    )
  );

  const query = new URLSearchParams(cleanParams as any).toString();

  const res = await fetch(
    `${environment.apiUrl}/api/accounts?${query}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to fetch users");
  }

  return res.json();
}

/* ---------------- UPDATE ACCOUNT STATUS ---------------- */
export async function updateAccountStatus(
  id: string,
  status: "Active" | "Suspend"
) {
  const token = localStorage.getItem("authToken");
  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/accounts/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to update status");
  }

  return res.json();
}
