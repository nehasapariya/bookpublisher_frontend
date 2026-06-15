import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { fetchAdminCategories, createCategory, updateCategory, deleteCategory } from '../../store/slices/adminSlice';

export default function CategoryManagement() {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((s) => s.admin);

  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  useEffect(() => { dispatch(fetchAdminCategories()); }, [dispatch]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setAdding(true);
    const res = await dispatch(createCategory(newName.trim()));
    setAdding(false);
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success(`Category "${newName.trim()}" added`);
      setNewName('');
    } else {
      toast.error(res.payload || 'Failed to add category');
    }
  };

  const handleEditSave = async (id) => {
    if (!editName.trim()) return;
    const res = await dispatch(updateCategory({ id, name: editName.trim() }));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success('Category updated');
      setEditId(null);
    } else {
      toast.error(res.payload || 'Failed to update');
    }
  };

  const handleDelete = async (cat) => {
    if (cat._count?.books > 0) {
      toast.error(`Cannot delete — ${cat._count.books} book(s) use this category`);
      return;
    }
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    const res = await dispatch(deleteCategory(cat.id));
    if (res.meta.requestStatus === 'fulfilled') toast.success(`"${cat.name}" deleted`);
    else toast.error(res.payload || 'Failed to delete');
  };

  return (
    <div className="text-white space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold">Category Management</h2>
        <p className="text-slate-400 text-sm mt-1">Add, edit or remove book categories. Categories with books cannot be deleted.</p>
      </div>

      {/* Add Category */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-4">Add New Category</h3>
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Science Fiction"
            className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />
          <button
            type="submit"
            disabled={adding || !newName.trim()}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {adding ? 'Adding...' : 'Add Category'}
          </button>
        </form>
      </div>

      {/* Category List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h3 className="text-white font-semibold">All Categories</h3>
          <span className="text-slate-400 text-sm">{categories.length} total</span>
        </div>

        {loading && categories.length === 0 ? (
          <div className="px-5 py-10 text-center text-slate-500">Loading...</div>
        ) : categories.length === 0 ? (
          <div className="px-5 py-10 text-center text-slate-500">No categories yet. Add one above.</div>
        ) : (
          <div className="divide-y divide-slate-800">
            {categories.map((cat) => (
              <div key={cat.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-800/40 transition">
                {editId === cat.id ? (
                  <>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleEditSave(cat.id); if (e.key === 'Escape') setEditId(null); }}
                      autoFocus
                      className="flex-1 bg-slate-800 border border-indigo-500 text-slate-100 rounded-lg px-3 py-1.5 text-sm focus:outline-none"
                    />
                    <button onClick={() => handleEditSave(cat.id)} className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition">Save</button>
                    <button onClick={() => setEditId(null)} className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-lg transition">Cancel</button>
                  </>
                ) : (
                  <>
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-slate-200 text-sm font-medium">{cat.name}</p>
                        <p className="text-slate-500 text-xs">{cat._count?.books ?? 0} book{cat._count?.books !== 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setEditId(cat.id); setEditName(cat.name); }}
                        className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat)}
                        disabled={cat._count?.books > 0}
                        className="text-xs bg-red-950 hover:bg-red-900 disabled:opacity-40 disabled:cursor-not-allowed text-red-400 border border-red-800 px-3 py-1.5 rounded-lg transition"
                        title={cat._count?.books > 0 ? `${cat._count.books} books use this category` : 'Delete category'}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
