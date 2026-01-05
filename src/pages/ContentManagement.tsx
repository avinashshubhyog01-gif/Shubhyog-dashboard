import React, { useEffect, useState, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

export default function ContentManagement() {
  const navigate = useNavigate();
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  const defaultActive = parts[1] || 'banner';

  // modal state is driven by URL or by firing a window event 'openContentModal'
  const [modalOpen, setModalOpen] = React.useState<boolean>(location.pathname.endsWith('/add'));
  const [modalActive, setModalActive] = React.useState<string>(defaultActive);

  // keep state in sync with URL changes
  useEffect(() => {
    const isAdd = location.pathname.endsWith('/add');
    const partsNow = location.pathname.split('/').filter(Boolean);
    const activeNow = partsNow[1] || 'banner';
    setModalActive(activeNow);
    setModalOpen(isAdd);
    if (isAdd) console.log('[ContentManagement] modal should open for', location.pathname);
  }, [location.pathname]);

  // listen to cross-window custom event to open the modal programmatically
  useEffect(() => {
    function onOpen(e: Event) {
      const ev = e as CustomEvent;
      const active = (ev?.detail?.active as string) || defaultActive;
      console.log('[ContentManagement] openContentModal event received for', active);
      setModalActive(active);
      setModalOpen(true);
      // keep URL consistent
      const target = `/content-management/${active}/add`;
      if (!window.location.pathname.endsWith('/add')) {
        window.history.pushState({}, '', target);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    }
    window.addEventListener('openContentModal', onOpen as EventListener);
    return () => window.removeEventListener('openContentModal', onOpen as EventListener);
  }, [defaultActive]);

  const close = () => {
    setModalOpen(false);
    const parent = window.location.pathname.replace(/\/add$/, '');
    navigate(parent, { replace: true });
  };

  return (
    <div className="w-full overflow-auto">
      <div className="flex items-center justify-between mb-4">
        {/* Title and Add button are shown in the global Header now */}
      </div>

      {/* Sub-navigation moved to Sidebar; keep header label for context */}

      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <Outlet />
      </div>

      {/* Add / Edit modal opens when URL ends with /add or when event is dispatched */}
      {modalOpen && (
        <ModalBannerAdd
          active={modalActive}
          close={close}
        />
      )}

    </div>
  );
};


function ModalBannerAdd({ active, close }: { active: string; close: () => void }) {
  const [bannerName, setBannerName] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("Home-Hero");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onChoose = () => inputRef.current?.click();

  const onFile = (f?: FileList | null) => {
    if (!f || f.length === 0) return;
    setFile(f[0]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      onFile(e.dataTransfer.files);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const submit = () => {
    // DEMO MODE: Backend API call commented out
    // TODO: wire to API
    console.log('Demo submission:', { bannerName, placeholder, category, type, file });
    alert('Content saved! (Demo Mode)');
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-[820px] max-w-full p-6 mx-4 border border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold">{active === 'banner' ? 'Add/Edit Banner' : 'Add'}</h3>
          <button onClick={close} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm text-gray-700 mb-1">Banner Name</label>
            <input value={bannerName} onChange={(e) => setBannerName(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Banner Name" />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Placeholder</label>
            <input value={placeholder} onChange={(e) => setPlaceholder(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Placeholder" />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Category</label>
            <input value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Category" />
          </div>

          <div className="col-span-2">
            <label className="block text-sm text-gray-700 mb-2">Type</label>
            <div className="flex gap-2 flex-wrap">
              {['Home-Hero','Home - Mid Section','Category Page','Offers Page','Custom'].map((t) => (
                <button key={t} onClick={() => setType(t)} className={`px-3 py-1 rounded ${type===t ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-700'}`}>{t}</button>
              ))}
            </div>
          </div>

          <div className="col-span-2">
            <label className="block text-sm text-gray-700 mb-2">Upload Photo</label>

            <div onDrop={onDrop} onDragOver={onDragOver} className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files)} />

              {!preview ? (
                <div>
                  <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-2 text-red-500">⤓</div>
                  <div className="text-sm text-gray-500">Drag & Drop or <button onClick={onChoose} className="text-red-500 underline">choose file</button> to upload</div>
                  <div className="text-xs text-gray-400 mt-1">Supported formats: Jpeg, png</div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <img src={preview} className="max-h-48 object-contain rounded shadow" alt="preview" />
                  <div className="flex gap-2">
                    <button onClick={onChoose} className="px-3 py-1 rounded border">Replace</button>
                    <button onClick={() => { setFile(null); setPreview(null); }} className="px-3 py-1 rounded bg-red-50 text-red-600">Remove</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-2 flex items-center justify-end gap-3 mt-4">
            <button onClick={close} className="px-4 py-2 rounded border">Cancel</button>
            <button onClick={submit} className="px-4 py-2 rounded bg-gradient-to-r from-[#ff6a00] to-[#ff3b00] text-white shadow">Confirm Action</button>
          </div>
        </div>
      </div>
    </div>
  );
}

