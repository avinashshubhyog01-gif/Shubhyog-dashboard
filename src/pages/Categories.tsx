import { useEffect, useRef, useState } from "react";
import type { BanquetCategory } from "../services/banquetCategory.service";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  toggleCategoryStatus,
  deleteCategory,
} from "../services/banquetCategory.service";

type Category = BanquetCategory;


/* ===================================================== */
/* ================= MAIN COMPONENT ==================== */
/* ===================================================== */

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* UI STATES */
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  /* PAGINATION */
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const menuRef = useRef<HTMLDivElement>(null);

  /* ---------------- FETCH DATA ---------------- */
  async function loadCategories() {
    try {
      setLoading(true);
      setError("");

      const res = await fetchCategories(page, 10);
      setCategories(res.data);
      setTotalPages(res.pagination.totalPages);
    } catch (err: any) {
      setError(err.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, [page]);

  /* ---------------- CLICK OUTSIDE MENU ---------------- */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---------------- ACTIONS ---------------- */
  async function onToggleStatus(id: string) {
    await toggleCategoryStatus(id);
    loadCategories();
  }

  async function onDeleteCategory() {
    if (!deleteId) return;
    await deleteCategory(deleteId);
    setDeleteId(null);
    loadCategories();
  }

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-end mb-5">
        <button
          onClick={() => setOpenAdd(true)}
          className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600"
        >
          + Add New Category
        </button>
      </div>

      {/* ERROR */}
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      {/* LOADING */}
      {loading && (
        <p className="text-gray-500 text-center mb-4">Loading categories…</p>
      )}

      {/* TABLE */}
      {!loading && (
        <table className="w-full text-gray-700">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-3 px-3 w-[60%]">Category Name</th>
              <th className="py-3 px-3 text-center">Status</th>
              <th className="py-3 px-3 text-center w-[80px]">Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((cat) => (
              <tr
                key={cat._id}
                className="border border-gray-200 hover:bg-gray-50"
              >
                <td className="py-3 px-3">{cat.name}</td>

                {/* STATUS */}
                <td className="py-3 px-3 text-center">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cat.status}
                      onChange={() => onToggleStatus(cat._id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-red-600 transition"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
                  </label>
                </td>

                {/* ACTION */}
                <td className="py-3 px-3 text-center relative">
                  <button
                    className="p-1 rounded-full hover:bg-gray-200"
                    onClick={() =>
                      setOpenMenuId(openMenuId === cat._id ? null : cat._id)
                    }
                  >
                    ⋮
                  </button>

                  {openMenuId === cat._id && (
                    <div
                      ref={menuRef}
                      className="absolute right-0 z-50 bg-white border rounded-xl shadow-xl w-36 mt-1"
                    >
                      <button
                        className="w-full px-4 py-2 text-left hover:bg-gray-100"
                        onClick={() => {
                          setEditCategory(cat);
                          setOpenMenuId(null);
                        }}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100"
                        onClick={() => {
                          setDeleteId(cat._id);
                          setOpenMenuId(null);
                        }}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* PAGINATION */}
      <div className="flex gap-2 mt-6 justify-center">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
        >
          ←
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`w-7 h-7 rounded-full ${
              page === i + 1
                ? "bg-gray-800 text-white"
                : "hover:bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 rounded hover:bg-gray-200 disabled:opacity-40"
        >
          →
        </button>
      </div>

      {/* MODALS */}
      {openAdd && (
        <AddCategoryModal
          onClose={() => setOpenAdd(false)}
          onSaved={loadCategories}
        />
      )}

      {editCategory && (
        <EditCategoryModal
          cat={editCategory}
          onClose={() => setEditCategory(null)}
          onSaved={loadCategories}
        />
      )}

      {deleteId && (
        <DeleteModal
          onClose={() => setDeleteId(null)}
          onDelete={onDeleteCategory}
        />
      )}
    </div>
  );
}

/* ===================================================== */
/* ===================== MODALS ======================== */
/* ===================================================== */

function AddCategoryModal({ onClose, onSaved }: any) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState(true);

  async function add() {
    await createCategory({ name, status });
    onClose();
    onSaved();
  }

  return (
    <ModalLayout title="Add New Category" onClose={onClose}>
      <input
        className="border w-full p-2 rounded mb-4"
        placeholder="Category name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={status}
          onChange={() => setStatus(!status)}
        />
        Active
      </label>

      <div className="flex justify-end gap-3 mt-6">
        <button onClick={onClose}>Cancel</button>
        <button onClick={add} className="bg-red-500 text-white px-5 py-2 rounded">
          Add
        </button>
      </div>
    </ModalLayout>
  );
}

function EditCategoryModal({ cat, onClose, onSaved }: any) {
  const [name, setName] = useState(cat.name);
  const [status, setStatus] = useState(cat.status);

  async function save() {
    await updateCategory(cat._id, { name, status });
    onClose();
    onSaved();
  }

  return (
    <ModalLayout title="Edit Category" onClose={onClose}>
      <input
        className="border w-full p-2 rounded mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={status}
          onChange={() => setStatus(!status)}
        />
        Active
      </label>

      <div className="flex justify-end gap-3 mt-6">
        <button onClick={onClose}>Cancel</button>
        <button onClick={save} className="bg-red-500 text-white px-5 py-2 rounded">
          Save
        </button>
      </div>
    </ModalLayout>
  );
}

function DeleteModal({ onClose, onDelete }: any) {
  return (
    <ModalLayout title="Delete Category?" onClose={onClose}>
      <p className="text-center text-gray-600">
        This action cannot be undone.
      </p>
      <div className="flex justify-center gap-4 mt-6">
        <button onClick={onClose}>Cancel</button>
        <button
          onClick={onDelete}
          className="bg-red-500 text-white px-5 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </ModalLayout>
  );
}

function ModalLayout({ title, onClose, children }: any) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[420px] p-6 rounded-xl">
        <div className="flex justify-between mb-4">
          <h2 className="font-semibold">{title}</h2>
          <button onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
