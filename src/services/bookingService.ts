import { environment } from "../environments/environment";

/* ===================================================== */
/* ======================= TYPES ======================= */
/* ===================================================== */

export type BookingStatus = "Completed" | "Pending" | "Cancelled";

export type FetchBookingsParams = {
  status?: BookingStatus;
  month?: number;        // 1–12
  page?: number;         // default = 1
  limit?: number;        // default = 10
  fetchAll?: boolean;    // ignore pagination (export)
};

/* ---------- BACKEND MODELS ---------- */

export type VenueRef =
  | string
  | {
      _id: string;
      name: string;
      address?: string;
    };

export type Booking = {
  _id: string;
  attendee: string;
  venue: VenueRef;
  bookingDate: string;
  guests: number;
  amount: number;
  status: BookingStatus;
  image?: string;
};

/* ---------- RESPONSE TYPE ---------- */

export type PaginatedBookingResponse = {
  data: Booking[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  statusCounts: {
    Completed: number;
    Pending: number;
    Cancelled: number;
  };
};

/* ===================================================== */
/* ================= AUTH HEADER HELPER ================ */
/* ===================================================== */

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

/* ===================================================== */
/* ================= FETCH BOOKINGS ==================== */
/* ===================================================== */

export async function fetchBookings(
  params: FetchBookingsParams = {}
): Promise<PaginatedBookingResponse> {
  const queryParams = new URLSearchParams();

  /* ---------- FILTERS ---------- */
  if (params.status) queryParams.append("status", params.status);
  if (params.month) queryParams.append("month", String(params.month));

  /* ---------- PAGINATION ---------- */
  if (!params.fetchAll) {
    queryParams.append("page", String(params.page ?? 1));
    queryParams.append("limit", String(params.limit ?? 10));
  } else {
    queryParams.append("fetchAll", "true");
  }

  const url = `${environment.apiUrl}/api/bookings${
    queryParams.toString() ? `?${queryParams.toString()}` : ""
  }`;

  const res = await fetch(url, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch bookings");
  }

  return data;
}

/* ===================================================== */
/* ================= CREATE BOOKING ==================== */
/* ===================================================== */

export async function createBooking(payload: {
  attendee: string;
  venue: string;
  bookingDate: string;
  guests: number;
  amount: number;
  paymentType: string;
  status: BookingStatus;
  image?: string;
}) {
  const res = await fetch(`${environment.apiUrl}/api/bookings`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to create booking");
  }

  return data;
}

/* ===================================================== */
/* ================= UPDATE BOOKING ==================== */
/* ===================================================== */

export async function updateBooking(
  id: string,
  payload: Partial<Booking>
) {
  const res = await fetch(`${environment.apiUrl}/api/bookings/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to update booking");
  }

  return data;
}

/* ===================================================== */
/* ================= DELETE BOOKING ==================== */
/* ===================================================== */

export async function deleteBooking(id: string) {
  const res = await fetch(`${environment.apiUrl}/api/bookings/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to delete booking");
  }

  return data;
}

/* ===================================================== */
/* ================= GET BOOKING BY ID ================= */
/* ===================================================== */

export async function getBookingById(id: string): Promise<Booking> {
  const res = await fetch(`${environment.apiUrl}/api/bookings/${id}`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch booking");
  }

  return data;
}

/* ===================================================== */
/* ================= FETCH ALL BOOKINGS ================= */
/* ===================================================== */
/* For export, reports, analytics ONLY */

export async function fetchAllBookings() {
  return fetchBookings({ fetchAll: true });
}
