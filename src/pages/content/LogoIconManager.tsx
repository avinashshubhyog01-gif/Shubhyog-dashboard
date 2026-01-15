import React, { useRef, useState, useEffect } from "react";
import { fetchBranding, updateBranding } from "../../services/brandingService";
import { environment } from "../../environments/environment";

/* ================= IMAGE URL FIX ================= */
const buildImageUrl = (path?: string | null) => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${environment.apiUrl}${path}`; // ✅ IMPORTANT FIX
};

export default function LogoIconManager() {
  const primaryRef = useRef<HTMLInputElement | null>(null);
  const iconRef = useRef<HTMLInputElement | null>(null);

  /* ================= STATE ================= */
  const [primaryFile, setPrimaryFile] = useState<File | null>(null);
  const [primaryPreview, setPrimaryPreview] = useState<string | null>(null);

  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  /* ================= LOAD EXISTING BRANDING ================= */
  const loadBranding = async () => {
    try {
      const data = await fetchBranding();

      setPrimaryPreview(buildImageUrl(data?.primaryLogo));
      setIconPreview(buildImageUrl(data?.appIcon));
    } catch (err) {
      console.error("Failed to load branding:", err);
    }
  };

  useEffect(() => {
    loadBranding();
  }, []);

  /* ================= PREVIEW FILES ================= */
  useEffect(() => {
    if (!primaryFile) return;
    const url = URL.createObjectURL(primaryFile);
    setPrimaryPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [primaryFile]);

  useEffect(() => {
    if (!iconFile) return;
    const url = URL.createObjectURL(iconFile);
    setIconPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [iconFile]);

  /* ================= FILE HANDLERS ================= */
  const onChoose = (which: "primary" | "icon") => {
    if (which === "primary") primaryRef.current?.click();
    else iconRef.current?.click();
  };

  const onFile = (which: "primary" | "icon", files?: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    if (which === "primary") setPrimaryFile(file);
    else setIconFile(file);
  };

  const onDrop = (which: "primary" | "icon", e: React.DragEvent) => {
    e.preventDefault();
    onFile(which, e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  const removeFile = (which: "primary" | "icon") => {
    if (which === "primary") {
      setPrimaryFile(null);
      setPrimaryPreview(null);
    } else {
      setIconFile(null);
      setIconPreview(null);
    }
  };

  const cancel = () => {
    loadBranding(); // ✅ restore server images
    setPrimaryFile(null);
    setIconFile(null);
  };

  /* ================= SUBMIT ================= */
  const submit = async () => {
    if (!primaryFile && !iconFile) {
      alert("Please upload at least one image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      if (primaryFile) formData.append("primaryLogo", primaryFile);
      if (iconFile) formData.append("appIcon", iconFile);

      await updateBranding(formData);

      await loadBranding(); // ✅ reload fresh image URLs

      setPrimaryFile(null);
      setIconFile(null);

      alert("Branding updated successfully");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to update branding");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI (UNCHANGED) ================= */
  return (
    <div className="p-6 w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-6">
        Add / Edit Logo
      </h2>

      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-8">
        {/* PRIMARY LOGO */}
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 md:col-span-3">
            <label className="block text-sm text-gray-600 mb-2">
              Primary Logo
            </label>
            <div className="w-full h-40 bg-gray-50 rounded-md border flex items-center justify-center overflow-hidden">
              {primaryPreview ? (
                <img
                  src={primaryPreview}
                  className="object-contain max-h-full"
                />
              ) : (
                <span className="text-gray-300">No image added</span>
              )}
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div
              onDrop={(e) => onDrop("primary", e)}
              onDragOver={onDragOver}
              className="border-2 border-dashed border-indigo-200 rounded-lg p-6 h-40 flex items-center justify-center"
            >
              <input
                ref={primaryRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onFile("primary", e.target.files)}
              />

              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Drag & Drop or{" "}
                  <button
                    onClick={() => onChoose("primary")}
                    className="text-red-500 underline"
                  >
                    choose file
                  </button>
                </p>

                {primaryPreview && (
                  <div className="flex gap-3 justify-center mt-3">
                    <button
                      onClick={() => onChoose("primary")}
                      className="px-3 py-1 border rounded"
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => removeFile("primary")}
                      className="px-3 py-1 bg-red-50 text-red-600 rounded"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* APP ICON */}
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 md:col-span-3">
            <label className="block text-sm text-gray-600 mb-2">
              App Icon
            </label>
            <div className="w-full h-40 bg-gray-50 rounded-md border flex items-center justify-center overflow-hidden">
              {iconPreview ? (
                <img
                  src={iconPreview}
                  className="object-contain max-h-full"
                />
              ) : (
                <span className="text-gray-300">No image added</span>
              )}
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div
              onDrop={(e) => onDrop("icon", e)}
              onDragOver={onDragOver}
              className="border-2 border-dashed border-indigo-200 rounded-lg p-6 h-40 flex items-center justify-center"
            >
              <input
                ref={iconRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onFile("icon", e.target.files)}
              />

              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Drag & Drop or{" "}
                  <button
                    onClick={() => onChoose("icon")}
                    className="text-red-500 underline"
                  >
                    choose file
                  </button>
                </p>

                {iconPreview && (
                  <div className="flex gap-3 justify-center mt-3">
                    <button
                      onClick={() => onChoose("icon")}
                      className="px-3 py-1 border rounded"
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => removeFile("icon")}
                      className="px-3 py-1 bg-red-50 text-red-600 rounded"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4">
          <button onClick={cancel} className="px-4 py-2 border rounded">
            Cancel
          </button>

          <button
            onClick={submit}
            disabled={loading}
            className="px-4 py-2 rounded bg-gradient-to-r from-[#ff6a00] to-[#ff3b00] text-white disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
