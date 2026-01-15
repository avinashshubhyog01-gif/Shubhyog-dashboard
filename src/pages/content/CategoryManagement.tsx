import { useState, useRef, useEffect } from "react";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  updateCategoryStatus,
  deleteCategory,
} from "../../services/categoryService";

/* ================= TYPES ================= */

interface Category {
  id: string;
  name: string;
  status: boolean;
}

export default function Categories() {
  /* ================= STATE ================= */
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);

  /* ================= CLICK OUTSIDE ================= */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= PAGINATION ================= */
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(categories.length / itemsPerPage);
  const shown = categories.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  /* ================= FETCH ================= */
  useEffect(() => {
    setLoading(true);
    fetchCategories({ page, limit: itemsPerPage })
      .then((res) => setCategories(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-end items-center mb-5">
        <button
          onClick={() => setOpenAdd(true)}
          className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600"
        >
          + Add New Category
        </button>
      </div>

      {/* TABLE */}
      <table className="w-full text-gray-700 mt-4">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="py-3 px-3 w-[60%]">Category Name</th>
            <th className="py-3 px-3 text-center">Status</th>
            <th className="py-3 px-3 text-center w-[80px]">Action</th>
          </tr>
        </thead>

        <tbody>
          {shown.map((cat) => (
            <tr
              key={cat.id}
              className="border border-gray-200/100 hover:bg-gray-50"
            >
              <td className="py-3 px-3">{cat.name}</td>

              {/* STATUS TOGGLE */}
              <td className="py-3 px-3 text-center">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cat.status}
                    onChange={async () => {
                      const newStatus = !cat.status;
                      await updateCategoryStatus(cat.id, newStatus);
                      setCategories((prev) =>
                        prev.map((c) =>
                          c.id === cat.id
                            ? { ...c, status: newStatus }
                            : c
                        )
                      );
                    }}
                    className="sr-only peer"
                  />

                  <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-red-600 transition"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
                </label>
              </td>

              {/* ACTION MENU */}
              <td className="py-3 px-3 text-center relative">
                <button
                  className="p-1 rounded-full hover:bg-gray-200"
                  onClick={() =>
                    setOpenMenuId(cat.id === openMenuId ? null : cat.id)
                  }
                >
                  ⋮
                </button>

                {openMenuId === cat.id && (
                  <div
                    ref={menuRef}
                    className="absolute z-50 right-0 bg-white border border-gray-200/100 rounded-xl shadow-xl w-36 mt-1 overflow-hidden"
                  >
                    <button
                      className="w-full px-4 py-2 hover:bg-gray-100 text-left text-sm"
                      onClick={() => {
                        setEditCategory(cat);
                        setOpenMenuId(null);
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="w-full px-4 py-2 hover:bg-gray-100 text-left text-sm text-red-600"
                      onClick={() => {
                        setDeleteId(cat.id);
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

      {/* PAGINATION */}
      <div className="flex gap-2 mt-4 justify-center">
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
          onSave={(cat: Category) =>
            setCategories((prev) => [...prev, cat])
          }
        />
      )}

      {editCategory && (
        <EditCategoryModal
          cat={editCategory}
          onClose={() => setEditCategory(null)}
          onSave={(updated: Category) =>
            setCategories((prev) =>
              prev.map((c) => (c.id === updated.id ? updated : c))
            )
          }
        />
      )}

      {deleteId && (
        <DeleteModal
          onClose={() => setDeleteId(null)}
          onDelete={async () => {
            await deleteCategory(deleteId);
            setCategories((prev) =>
              prev.filter((c) => c.id !== deleteId)
            );
            setDeleteId(null);
          }}
        />
      )}
    </div>
  );
}

/* ================= ADD CATEGORY ================= */

function AddCategoryModal({ onClose, onSave }: any) {
  const [name, setName] = useState("");
  const [active, setActive] = useState(true);

  async function add() {
    const res = await createCategory({ name, status: active });
    onSave(res.data);
    onClose();
  }

  return (
    <ModalLayout title="Add New Category" onClose={onClose}>
      <label className="text-sm">Category Name</label>
      <input
        className="border border-gray-200/100 w-full p-2 rounded mt-1 mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="text-sm block mb-1">Status</label>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={active}
          onChange={() => setActive(!active)}
          className="sr-only peer"
        />
        <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-red-600 transition"></div>
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-6"></div>
      </label>

      <div className="flex justify-end gap-3 mt-6">
        <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>
          Cancel
        </button>
        <button className="px-6 py-2 bg-red-500 text-white rounded" onClick={add}>
          Add
        </button>
      </div>
    </ModalLayout>
  );
}

/* ================= EDIT CATEGORY ================= */

function EditCategoryModal({ cat, onClose, onSave }: any) {
  const [name, setName] = useState(cat.name);
  const [active, setActive] = useState(cat.status);

  async function save() {
    await updateCategory(cat.id, { name, status: active });
    onSave({ ...cat, name, status: active });
    onClose();
  }

  return (
    <ModalLayout title="Edit Category" onClose={onClose}>
      <label className="text-sm">Category Name</label>
      <input
        className="border border-gray-200/100 w-full p-2 rounded mt-1 mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="text-sm block mb-1">Status</label>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={active}
          onChange={() => setActive(!active)}
          className="sr-only peer"
        />
        <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-red-600 transition"></div>
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-6"></div>
      </label>

      <div className="flex justify-end gap-3 mt-6">
        <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>
          Cancel
        </button>
        <button className="px-6 py-2 bg-red-500 text-white rounded" onClick={save}>
          Save
        </button>
      </div>
    </ModalLayout>
  );
}

/* ================= DELETE ================= */

function DeleteModal({ onClose, onDelete }: any) {
  return (
    <ModalLayout title="Delete Category?" onClose={onClose}>
      <p className="text-sm text-gray-600 text-center">
        Are you sure? This action can't be undone.
      </p>

      <div className="flex justify-center gap-3 mt-6">
        <button className="px-4 py-2 bg-gray-200 rounded" onClick={onClose}>
          Cancel
        </button>
        <button
          className="px-6 py-2 bg-red-500 text-white rounded"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </ModalLayout>
  );
}

/* ================= MODAL WRAPPER ================= */

function ModalLayout({ title, onClose, children }: any) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[420px] shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg">{title}</h2>
          <button onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
