// services/banquetProfileService.ts
import { environment } from "../environments/environment";

export async function getBanquetProfile(id: string) {
  const token = localStorage.getItem("authToken");
  const res = await fetch(`${environment.apiUrl}/api/banquets/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch profile");
  return data.data;
}

export async function updateBanquetStatus(
  id: string,
  status: "Approved" | "Pending" | "Reject"
) {
  const token = localStorage.getItem("authToken");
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
  return data.data;
}

export async function deleteBanquet(id: string) {
  const token = localStorage.getItem("authToken");
  const res = await fetch(`${environment.apiUrl}/api/banquets/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to delete banquet");
}
