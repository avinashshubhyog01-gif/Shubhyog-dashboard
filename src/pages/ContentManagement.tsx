import React, { useEffect, useState, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { createBanner } from "../services/bannerService";
import { getImageUrl } from "../utils/getImageUrl";
/* ======================================================
   CONTENT MANAGEMENT WRAPPER
====================================================== */

export default function ContentManagement() {
  const navigate = useNavigate();
  const location = useLocation();

  const parts = location.pathname.split("/").filter(Boolean);
  const defaultActive = parts[1] || "banner";

  const [modalOpen, setModalOpen] = useState<boolean>(
    location.pathname.endsWith("/add")
  );
  const [modalActive, setModalActive] = useState<string>(defaultActive);

  /* ================= SYNC MODAL WITH URL ================= */
  useEffect(() => {
    const isAdd = location.pathname.endsWith("/add");
    const partsNow = location.pathname.split("/").filter(Boolean);
    const activeNow = partsNow[1] || "banner";

    setModalActive(activeNow);
    setModalOpen(isAdd);
  }, [location.pathname]);

  /* ================= OPEN MODAL VIA GLOBAL EVENT ================= */
  useEffect(() => {
    const onOpen = (e: Event) => {
      const ev = e as CustomEvent;
      const active = (ev?.detail?.active as string) || defaultActive;

      setModalActive(active);
      setModalOpen(true);

      const target = `/content-management/${active}/add`;
      if (!window.location.pathname.endsWith("/add")) {
        window.history.pushState({}, "", target);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }
    };

    window.addEventListener("openContentModal", onOpen as EventListener);
    return () =>
      window.removeEventListener("openContentModal", onOpen as EventListener);
  }, [defaultActive]);

  const close = () => {
    setModalOpen(false);
    const parent = window.location.pathname.replace(/\/add$/, "");
    navigate(parent, { replace: true });
  };

  return (
    <div className="w-full overflow-auto">
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <Outlet />
      </div>

      {modalOpen && <ModalBannerAdd active={modalActive} close={close} />}
    </div>
  );
}

/* ======================================================
   ADD / EDIT BANNER MODAL
====================================================== */

function ModalBannerAdd({
  active,
  close,
}: {
  active: string;
  close: () => void;
}) {
  /* ================= FORM STATE ================= */
  const [bannerName, setBannerName] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("Home-Hero");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<"Active" | "Scheduled" | "Inactive">(
    "Active"
  );

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  /* ================= ESC TO CLOSE ================= */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  /* ================= IMAGE PREVIEW ================= */
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  /* ================= FILE HANDLERS ================= */
  const onChoose = () => inputRef.current?.click();

  const onFile = (files?: FileList | null) => {
    if (!files || !files.length) return;
    setFile(files[0]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onFile(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  /* ================= AUTO STATUS ================= */
  useEffect(() => {
    if (!startDate) return;
    if (new Date(startDate) > new Date()) {
      setStatus("Scheduled");
    } else {
      setStatus("Active");
    }
  }, [startDate]);

  /* ================= SUBMIT ================= */
  const submit = async () => {
    try {
      if (!file || !startDate || !endDate) {
        alert("Image, Start Date and End Date are required");
        return;
      }

      setSaving(true);

      const placementMap: Record<
        string,
        "Homepage" | "Footer" | "Other"
      > = {
        "Home-Hero": "Homepage",
        "Home - Mid Section": "Homepage",
        "Category Page": "Other",
        "Offers Page": "Other",
        Custom: "Other",
      };

      const formData = new FormData();

      /* ===== REQUIRED BY BACKEND ===== */
      formData.append("placement", placementMap[type]);
      formData.append("status", status);
      formData.append("startDate", new Date(startDate).toISOString());
      formData.append("endDate", new Date(endDate).toISOString());
      formData.append("image", file);

      /* ===== OPTIONAL (SAFE) ===== */
      if (bannerName.trim()) formData.append("name", bannerName.trim());
      if (placeholder.trim()) formData.append("placeholder", placeholder.trim());
      if (category.trim()) formData.append("category", category.trim());

      await createBanner(formData);

      window.dispatchEvent(new Event("banner:refresh"));
      close();
    } catch (err: any) {
      console.error("Banner create failed:", err);
      alert("Failed to save banner");
    } finally {
      setSaving(false);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={close}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl w-[820px] max-w-full p-6 mx-4 border border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {active === "banner" ? "Add Banner" : "Add"}
          </h3>
          <button onClick={close} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Dates */}
          <div>
            <label className="block text-sm mb-1">Start Date *</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">End Date *</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Meta */}
          <div className="col-span-2">
            <label className="block text-sm mb-1">Banner Name</label>
            <input
              value={bannerName}
              onChange={(e) => setBannerName(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Placeholder</label>
            <input
              value={placeholder}
              onChange={(e) => setPlaceholder(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Category</label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Type */}
          <div className="col-span-2">
            <label className="block text-sm mb-2">Placement Type</label>
            <div className="flex gap-2 flex-wrap">
              {[
                "Home-Hero",
                "Home - Mid Section",
                "Category Page",
                "Offers Page",
                "Custom",
              ].map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-3 py-1 rounded ${
                    type === t
                      ? "bg-red-50 text-red-600"
                      : "bg-gray-100"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Image */}
         <div className="col-span-2">
  <label className="block text-sm mb-2">Upload Photo *</label>

  <div
    onDrop={(e) => {
      e.preventDefault();
      if (e.dataTransfer.files?.length) {
        onFile(e.dataTransfer.files);
      }
    }}
    onDragOver={(e) => e.preventDefault()}
    className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-red-400 transition"
    onClick={onChoose}
  >
    <input
      ref={inputRef}
      type="file"
      accept="image/png,image/jpeg,image/jpg,image/webp"
      className="hidden"
      onChange={(e) => {
        onFile(e.target.files);
        e.currentTarget.value = ""; // ✅ allow re-select same file
      }}
    />

    {!preview ? (
      <div className="text-sm text-gray-600">
        Drag & Drop or{" "}
        <span className="text-red-500 underline">choose file</span>
        <div className="text-xs text-gray-400 mt-1">
          PNG, JPG, JPEG, WEBP
        </div>
      </div>
    ) : (
      <div className="flex flex-col items-center gap-3">
        <img
          src={preview}
          alt="Preview"
          className="max-h-48 rounded object-contain shadow"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setFile(null);
            setPreview(null);
          }}
          className="text-red-600 text-sm underline"
        >
          Remove
        </button>
      </div>
    )}
  </div>
</div>


          {/* Actions */}
          <div className="col-span-2 flex justify-end gap-3 mt-4">
            <button onClick={close} className="px-4 py-2 border rounded">
              Cancel
            </button>
            <button
              onClick={submit}
              disabled={saving}
              className="px-4 py-2 rounded bg-gradient-to-r from-[#ff6a00] to-[#ff3b00] text-white"
            >
              {saving ? "Saving..." : "Confirm Action"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
