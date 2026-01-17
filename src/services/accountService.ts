import { environment } from "../environments/environment";
import { authFetch } from "../utils/authFetch";

/* ---------------- TYPES ---------------- */
type FetchAccountsParams = {
  role?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
};

/* ---------------- FETCH ACCOUNTS (LIST) ---------------- */
export async function fetchAccounts(params: FetchAccountsParams) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([_, value]) => value !== undefined && value !== ""
    )
  );

  const query = new URLSearchParams(
    cleanParams as Record<string, string>
  ).toString();

  const res = await authFetch(
    `${environment.apiUrl}/accounts?${query}`,
    {
      method: "GET",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
}

/* ---------------- FETCH SINGLE ACCOUNT (PROFILE) ---------------- */
export async function getAccountProfile(id: string) {
  const res = await authFetch(
    `${environment.apiUrl}/accounts/${id}`,
    {
      method: "GET",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch account profile");
  }

  return res.json(); // expected: { data }
}

/* ---------------- UPDATE ACCOUNT STATUS ---------------- */
export async function updateAccountStatus(
  id: string,
  status: "Active" | "Suspend"
) {
  const res = await authFetch(
    `${environment.apiUrl}/accounts/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to update status");
  }

  return res.json();
}
