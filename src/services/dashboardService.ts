import { environment } from "../environments/environment";
import { authFetch } from "../utils/authFetch";

/* ================= DASHBOARD STATS ================= */
export async function fetchDashboardStats() {
  const res = await authFetch(
    `${environment.apiUrl}/dashboard/stats`,
    {
      method: "GET",
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch dashboard stats");
  }

  return data;
}

/* ================= REVENUE STATS ================= */
export async function fetchRevenueStats(year: number) {
  const res = await authFetch(
    `${environment.apiUrl}/dashboard/revenue?year=${year}`,
    {
      method: "GET",
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch revenue stats");
  }

  return data;
}
