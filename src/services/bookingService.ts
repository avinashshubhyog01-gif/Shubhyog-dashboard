import { environment } from "../environments/environment";

/* ---------------- TYPES ---------------- */
export type FetchBookingsParams = {
  status?: "Completed" | "Pending" | "Cancelled";
  month?: number;
  page?: number;
  limit?: number;
};

/* ---------------- FETCH BOOKINGS ---------------- */
export async function fetchBookings(params: FetchBookingsParams) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  // ✅ build query safely
  const queryParams = new URLSearchParams();

  if (params.status) queryParams.append("status", params.status);
  if (params.month) queryParams.append("month", String(params.month));
  if (params.page) queryParams.append("page", String(params.page));
  if (params.limit) queryParams.append("limit", String(params.limit));

  const queryString = queryParams.toString();

  // ✅ FIXED PATH (/api/bookings)
  const res = await fetch(
    `${environment.apiUrl}/api/bookings${queryString ? `?${queryString}` : ""}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch bookings");
  }

  return res.json();
}

/* ---------------- CREATE BOOKING ---------------- */
export async function createBooking(payload: {
  attendee: string;
  venue: string;
  bookingDate: string;
  guests: number;
  amount: number;
  paymentType: string;
  status: "Completed" | "Pending" | "Cancelled";
  image?: string;
}) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(`${environment.apiUrl}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create booking");
  }

  return data;
}
/* ---------------- DELETE BOOKING ---------------- */
export async function deleteBooking(id: string) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/bookings/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to delete booking");
  }

  return res.json();
}
/* ---------------- UPDATE BOOKING ---------------- */
export async function updateBooking(
  id: string,
  payload: any
) {
  const token = localStorage.getItem("authToken");

  const res = await fetch(
    `${environment.apiUrl}/api/bookings/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );

  if (!res.ok) throw new Error("Failed to update booking");
  return res.json();
}
/* ---------------- GET BOOKING BY ID ---------------- */
export async function getBookingById(id: string) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${environment.apiUrl}/api/bookings/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch booking");
  }

  return res.json();
}

