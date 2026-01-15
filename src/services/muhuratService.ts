import { environment } from "../environments/environment";

export async function fetchMarriageMuhurat(
  month: number,
  year: number
) {
  const res = await fetch(
    `${environment.apiUrl}/api/muhurat/marriage?month=${month + 1}&year=${year}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch marriage muhurat");
  }

  return res.json();
}
