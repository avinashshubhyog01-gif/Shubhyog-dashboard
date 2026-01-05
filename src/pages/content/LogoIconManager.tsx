import React, { useRef, useState, useEffect } from "react";

export default function LogoIconManager() {
  const primaryRef = useRef<HTMLInputElement | null>(null);
  const iconRef = useRef<HTMLInputElement | null>(null);

  const [primaryFile, setPrimaryFile] = useState<File | null>(null);
  const [primaryPreview, setPrimaryPreview] = useState<string | null>(null);

  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);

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

  const onChoose = (which: "primary" | "icon") => {
    if (which === "primary") primaryRef.current?.click();
    else iconRef.current?.click();
  };

  const onFile = (which: "primary" | "icon", f?: FileList | null) => {
    if (!f || f.length === 0) return;
    const file = f[0];
    if (which === "primary") setPrimaryFile(file);
    else setIconFile(file);
  };

  const onDrop = (which: "primary" | "icon", e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      onFile(which, e.dataTransfer.files);
    }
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
    // revert to initial state
    setPrimaryFile(null);
    setPrimaryPreview(null);
    setIconFile(null);
    setIconPreview(null);
  };

  const submit = () => {
    console.log("Submit Logo/Icon", { primaryFile, iconFile });
    // DEMO MODE: Backend API call commented out
    // TODO: wire API to upload files
    alert("Saved (placeholder - demo mode)");
  };

  return (
    <div className="p-6 w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-6">Add/Edit Logo</h2>

      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-8">
        {/* Primary Logo row */}
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 md:col-span-3">
            <label className="block text-sm text-gray-600 mb-2">Primary Logo</label>
            <div className="w-full h-40 bg-gray-50 rounded-md border border-gray-100 flex items-center justify-center overflow-hidden">
              {primaryPreview ? (
                <img src={primaryPreview} alt="primary-preview" className="object-contain max-h-full" />
              ) : (
                <div className="text-gray-300 text-center">No image added</div>
              )}
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div
              onDrop={(e) => onDrop("primary", e)}
              onDragOver={onDragOver}
              className="border-2 border-dashed border-indigo-200 rounded-lg p-6 h-40 flex items-center justify-center"
            >
              <input ref={primaryRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile("primary", e.target.files)} />

              <div className="text-center">
                <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-2 text-red-500">⤓</div>
                <div className="text-sm text-gray-500">Drag & Drop or <button onClick={() => onChoose("primary")} className="text-red-500 underline">choose file</button> to upload</div>
                <div className="text-xs text-gray-400 mt-1">Supported formats: Jpeg, png, svg</div>
                {primaryPreview && (
                  <div className="flex gap-3 justify-center mt-3">
                    <button onClick={() => onChoose("primary")} className="px-3 py-1 rounded border">Replace</button>
                    <button onClick={() => removeFile("primary")} className="px-3 py-1 rounded bg-red-50 text-red-600">Remove</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* App Icon row */}
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 md:col-span-3">
            <label className="block text-sm text-gray-600 mb-2">App Icon</label>
            <div className="w-full h-40 bg-gray-50 rounded-md border border-gray-100 flex items-center justify-center overflow-hidden">
              {iconPreview ? (
                <img src={iconPreview} alt="icon-preview" className="object-contain max-h-full" />
              ) : (
                <div className="text-gray-300 text-center">No image added</div>
              )}
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div
              onDrop={(e) => onDrop("icon", e)}
              onDragOver={onDragOver}
              className="border-2 border-dashed border-indigo-200 rounded-lg p-6 h-40 flex items-center justify-center"
            >
              <input ref={iconRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile("icon", e.target.files)} />

              <div className="text-center">
                <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-2 text-red-500">⤓</div>
                <div className="text-sm text-gray-500">Drag & Drop or <button onClick={() => onChoose("icon")} className="text-red-500 underline">choose file</button> to upload</div>
                <div className="text-xs text-gray-400 mt-1">Supported formats: Jpeg, png, svg</div>
                {iconPreview && (
                  <div className="flex gap-3 justify-center mt-3">
                    <button onClick={() => onChoose("icon")} className="px-3 py-1 rounded border">Replace</button>
                    <button onClick={() => removeFile("icon")} className="px-3 py-1 rounded bg-red-50 text-red-600">Remove</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <button onClick={cancel} className="px-4 py-2 rounded border">Cancel</button>
          <button onClick={submit} className="px-4 py-2 rounded bg-gradient-to-r from-[#ff6a00] to-[#ff3b00] text-white shadow">Add</button>
        </div>
      </div>

    </div>
  );
}
