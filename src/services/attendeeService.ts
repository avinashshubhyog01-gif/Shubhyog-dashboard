import { environment } from "../environments/environment";

/* ================= TYPES ================= */

export type Attendee = {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  image?: string;
};

export type PaginatedAttendeeResponse = {
  data: Attendee[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

/* ================= AUTH HEADERS ================= */

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem("authToken");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}

/* ================= FETCH ATTENDEES ================= */

export async function fetchAttendees(
  page = 1,
  limit = 10
): Promise<PaginatedAttendeeResponse> {
  const res = await fetch(
    `${environment.apiUrl}/api/attendees?page=${page}&limit=${limit}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch attendees");
  }

  return data;
}

/* ================= CREATE ATTENDEE ================= */

export async function createAttendee(formData: FormData) {
  const res = await fetch(`${environment.apiUrl}/api/attendees`, {
    method: "POST",
    headers: getAuthHeaders(), // ❗ DO NOT set Content-Type for FormData
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create attendee");
  }

  return data;
}

/* ================= UPDATE ATTENDEE ================= */

export async function updateAttendee(
  id: string,
  formData: FormData
) {
  const res = await fetch(`${environment.apiUrl}/api/attendees/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: formData,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update attendee");
  }

  return data;
}

/* ================= DELETE ATTENDEE ================= */

export async function deleteAttendee(id: string) {
  const res = await fetch(
    `${environment.apiUrl}/api/attendees/${id}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete attendee");
  }

  return data;
}

/* ================= GET ATTENDEE BY ID ================= */

export async function getAttendeeById(id: string): Promise<Attendee> {
  const res = await fetch(
    `${environment.apiUrl}/api/attendees/${id}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch attendee");
  }

  return data.data;
}
