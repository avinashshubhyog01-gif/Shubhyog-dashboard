// shubhyog_web/src/services/venueService.ts
import { environment } from "../environments/environment";

/* ---------------- TYPES ---------------- */
export type Venue = {
  _id: string;
  name: string;
  category: string;
  image: string;
  address: string;
  price: number;
};

export type FetchVenuesParams = {
  page?: number;
  limit?: number;
};

/* ---------------- FETCH VENUES ---------------- */
export async function fetchVenues(params: FetchVenuesParams = {}) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const queryParams = new URLSearchParams();
  if (params.page) queryParams.append("page", String(params.page));
  if (params.limit) queryParams.append("limit", String(params.limit));

  const queryString = queryParams.toString();

  const res = await fetch(
    `${environment.apiUrl}/api/venues${queryString ? `?${queryString}` : ""}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch venues");
  }

  return res.json();
}

/* ---------------- GET VENUE BY ID ---------------- */
export async function getVenueById(id: string) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/venues/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch venue");
  }

  return res.json();
}

/* ---------------- CREATE VENUE ---------------- */
export async function createVenue(payload: {
  name: string;
  category: string;
  image: string;
  address: string;
  price: number;
}) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/venues`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create venue");
  }

  return data;
}

/* ---------------- UPDATE VENUE ---------------- */
export async function updateVenue(id: string, payload: Partial<Venue>) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/venues/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update venue");
  }

  return data;
}

/* ---------------- DELETE VENUE ---------------- */
export async function deleteVenue(id: string) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/venues/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to delete venue");
  }

  return res.json();
}
