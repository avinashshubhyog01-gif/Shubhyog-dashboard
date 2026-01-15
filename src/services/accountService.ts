import { environment } from "../environments/environment";

/* ---------------- FETCH ACCOUNTS (LIST) ---------------- */
type FetchAccountsParams = {
  role?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
};

export async function fetchAccounts(params: FetchAccountsParams) {
  const token = localStorage.getItem("authToken");

  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([_, value]) => value !== undefined && value !== ""
    )
  );

  const query = new URLSearchParams(cleanParams as any).toString();

  const res = await fetch(`${environment.apiUrl}/accounts?${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
}

/* ---------------- FETCH SINGLE ACCOUNT (PROFILE) ---------------- */
export async function getAccountProfile(id: string) {
  const token = localStorage.getItem("authToken");

  const res = await fetch(`${environment.apiUrl}/accounts/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch account profile");
  }

  return res.json(); // 👈 expected: { data: {...} }
}

/* ---------------- UPDATE ACCOUNT STATUS ---------------- */
export async function updateAccountStatus(
  id: string,
  status: "Active" | "Suspend"
) {
  const token = localStorage.getItem("authToken");

  const res = await fetch(
    `${environment.apiUrl}/accounts/${id}/status`,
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
    throw new Error("Failed to update status");
  }

  return res.json();
}
