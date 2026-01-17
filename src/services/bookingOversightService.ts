const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export type BookingStatus = "Complete" | "Pending" | "Cancelled";

/* =====================================================
   HELPERS
===================================================== */
function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("AUTH_MISSING");
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}

function handleAuthError(status: number) {
  // ONLY logout if token is invalid
  if (status === 401) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
  }

  // 403 = permission issue → DO NOT LOGOUT
  if (status === 403) {
    throw new Error("FORBIDDEN");
  }
}


/* =====================================================
   LIST BOOKINGS
===================================================== */
export async function fetchBookingOversight(params: {
  page: number;
  limit: number;
  status?: BookingStatus;
  search?: string;
}) {
  const query = new URLSearchParams(
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== "")
      .reduce((acc, [k, v]) => {
        acc[k] = String(v);
        return acc;
      }, {} as Record<string, string>)
  ).toString();

  let res: Response;

  try {
    res = await fetch(`${API}/api/booking-oversight?${query}`, {
      headers: {
        ...getAuthHeaders(),
      },
    });
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("BOOKING OVERSIGHT API ERROR:", text);

    throw new Error(text || "Failed to fetch booking oversight");
  }

  return res.json();
}

/* =====================================================
   UPDATE BOOKING STATUS
===================================================== */
export async function updateBookingStatus(
  id: string,
  status: BookingStatus
) {
  let res: Response;

  try {
    res = await fetch(`${API}/api/booking-oversight/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify({ status }),
    });
  } catch {
    throw new Error("Network error");
  }

  if (!res.ok) {
    handleAuthError(res.status);

    const text = await res.text();
    console.error("UPDATE STATUS ERROR:", text);

    throw new Error(text || "Failed to update booking status");
  }

  return res.json();
}
