import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { updateStock, addInventoryItem } from '../../store/slices/vendorSlice';
import InputField from '../../components/common/InputField';

const STOCK_STYLE = {
  in_stock: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  low_stock: 'bg-amber-950 text-amber-400 border border-amber-800',
  out_of_stock: 'bg-red-950 text-red-400 border border-red-800',
};

const GENRES = ['Fiction', 'Non-Fiction', 'Technology', 'Self-Help', 'Business', 'History', 'Science', 'Psychology'];

export default function Inventory() {
  const dispatch = useDispatch();
  const { inventory } = useSelector((s) => s.vendor);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [editStock, setEditStock] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ title: '', author: '', genre: 'Fiction', price: '', stock: '', sku: '', cover: '' });

  const filtered = inventory.filter((i) => {
    const q = search.toLowerCase();
    const matchSearch = !q || i.title.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q);
    const matchFilter = filter === 'All' || i.status === filter.toLowerCase().replace(' ', '_');
    return matchSearch && matchFilter;
  });

  const handleUpdateStock = (id, title) => {
    const val = parseInt(editStock);
    if (isNaN(val) || val < 0) { toast.error('Enter a valid stock number'); return; }
    dispatch(updateStock({ id, stock: val }));
    setEditingId(null);
    toast.success(`Stock updated for "${title}"`);
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    dispatch(addInventoryItem({
      ...addForm,
      price: parseFloat(addForm.price) || 0,
      stock: parseInt(addForm.stock) || 0,
      cover: addForm.cover || `https://picsum.photos/seed/${Date.now()}/300/420`,
    }));
    toast.success('Item added to inventory');
    setShowAdd(false);
    setAddForm({ title: '', author: '', genre: 'Fiction', price: '', stock: '', sku: '', cover: '' });
  };

  const inStock = inventory.filter((i) => i.status === 'in_stock').length;
  const lowStock = inventory.filter((i) => i.status === 'low_stock').length;
  const outOfStock = inventory.filter((i) => i.status === 'out_of_stock').length;

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Inventory</h2>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Item
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'In Stock', value: inStock, color: 'text-emerald-400', bg: 'bg-emerald-950/50 border-emerald-800' },
          { label: 'Low Stock', value: lowStock, color: 'text-amber-400', bg: 'bg-amber-950/50 border-amber-800' },
          { label: 'Out of Stock', value: outOfStock, color: 'text-red-400', bg: 'bg-red-950/50 border-red-800' },
        ].map((s) => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title or SKU..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-amber-500 transition" />
        </div>
        <div className="flex gap-2">
          {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition whitespace-nowrap ${filter === f ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800 border-b border-slate-700">
              <tr>
                <th className="text-left text-slate-400 font-medium px-4 py-3">Book</th>
                <th className="text-left text-slate-400 font-medium px-4 py-3">SKU</th>
                <th className="text-right text-slate-400 font-medium px-4 py-3">Price</th>
                <th className="text-right text-slate-400 font-medium px-4 py-3">Sold</th>
                <th className="text-center text-slate-400 font-medium px-4 py-3">Stock</th>
                <th className="text-center text-slate-400 font-medium px-4 py-3">Status</th>
                <th className="text-center text-slate-400 font-medium px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={item.cover} alt={item.title} className="w-8 h-11 object-cover rounded flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-slate-200 font-medium text-sm line-clamp-1">{item.title}</p>
                        <p className="text-slate-500 text-xs">{item.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs font-mono">{item.sku}</td>
                  <td className="px-4 py-3 text-right text-amber-400 font-bold">${item.price}</td>
                  <td className="px-4 py-3 text-right text-slate-300">{item.sold}</td>
                  <td className="px-4 py-3 text-center">
                    {editingId === item.id ? (
                      <div className="flex items-center gap-1 justify-center">
                        <input type="number" value={editStock} onChange={(e) => setEditStock(e.target.value)}
                          className="w-16 bg-slate-800 border border-amber-500 text-slate-100 rounded px-2 py-1 text-xs text-center focus:outline-none" />
                        <button onClick={() => handleUpdateStock(item.id, item.title)} className="text-emerald-400 hover:text-emerald-300 text-xs">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </button>
                        <button onClick={() => setEditingId(null)} className="text-slate-500 hover:text-slate-300 text-xs">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                    ) : (
                      <span className={`font-bold ${item.stock === 0 ? 'text-red-400' : item.stock <= 10 ? 'text-amber-400' : 'text-slate-200'}`}>{item.stock}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${STOCK_STYLE[item.status]}`}>
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => { setEditingId(item.id); setEditStock(String(item.stock)); }}
                      className="text-xs text-amber-400 hover:text-amber-300 transition font-medium">
                      Update Stock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Item Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold">Add Inventory Item</h3>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleAddItem} className="space-y-4">
              <InputField label="Book Title" name="title" value={addForm.title} onChange={(e) => setAddForm({ ...addForm, title: e.target.value })} required />
              <InputField label="Author" name="author" value={addForm.author} onChange={(e) => setAddForm({ ...addForm, author: e.target.value })} required />
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-slate-400">Genre</label>
                  <select value={addForm.genre} onChange={(e) => setAddForm({ ...addForm, genre: e.target.value })}
                    className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition">
                    {GENRES.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <InputField label="SKU" name="sku" value={addForm.sku} onChange={(e) => setAddForm({ ...addForm, sku: e.target.value })} placeholder="BK-XXXX" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Price ($)" type="number" name="price" value={addForm.price} onChange={(e) => setAddForm({ ...addForm, price: e.target.value })} required />
                <InputField label="Initial Stock" type="number" name="stock" value={addForm.stock} onChange={(e) => setAddForm({ ...addForm, stock: e.target.value })} required />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2.5 rounded-xl transition">Add Item</button>
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
