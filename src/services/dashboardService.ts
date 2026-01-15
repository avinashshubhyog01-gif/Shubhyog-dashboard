import { environment } from "../environments/environment";

/* ---------------- DASHBOARD STATS ---------------- */

export async function fetchDashboardStats() {
  const token = localStorage.getItem("authToken");

  const res = await fetch(`${environment.apiUrl}/dashboard/stats`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch dashboard stats");
  }

  return res.json();
}

/* ---------------- REVENUE STATS ---------------- */

export async function fetchRevenueStats(year: number) {
  const token = localStorage.getItem("authToken");

  const res = await fetch(
    `${environment.apiUrl}/dashboard/revenue?year=${year}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch revenue stats");
  }

  return res.json();
}
        