import { environment } from "../environments/environment";

export async function uploadImage(file: File) {
  const token = localStorage.getItem("authToken");

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${environment.apiUrl}/uploads`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error("Image upload failed");

  return data.filename;
}
