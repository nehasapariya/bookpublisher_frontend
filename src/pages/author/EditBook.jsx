import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { fetchBookById, updateBook, uploadCoverImage, fetchCategories, clearUploads } from '../../store/slices/authorSlice';
import InputField from '../../components/common/InputField';

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

export default function EditBook() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedBook, categories, loading, uploadingCover } = useSelector((s) => s.author);

  const [form, setForm] = useState({ title: '', categoryId: '', price: '', stock: '', description: '', authorName: '' });
  const [coverPreview, setCoverPreview] = useState(null);
  const [newCoverUrl, setNewCoverUrl] = useState(null);

  useEffect(() => {
    dispatch(fetchBookById(id));
    dispatch(fetchCategories());
    dispatch(clearUploads());
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedBook) {
      setForm({
        title: selectedBook.title || '',
        categoryId: selectedBook.category?.id || '',
        price: selectedBook.price?.toString() || '',
        stock: selectedBook.stock?.toString() || '',
        description: selectedBook.description || '',
        authorName: selectedBook.authorName || '',
      });
      setCoverPreview(selectedBook.coverImage ? `${BASE_URL}${selectedBook.coverImage}` : null);
    }
  }, [selectedBook]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCover = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please upload an image file'); return; }
    setCoverPreview(URL.createObjectURL(file));
    const res = await dispatch(uploadCoverImage(file));
    if (res.meta.requestStatus === 'rejected') {
      toast.error(res.payload || 'Cover upload failed');
    } else {
      setNewCoverUrl(res.payload);
      toast.success('Cover updated');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      id,
      title: form.title,
      description: form.description,
      price: parseFloat(form.price) || 0,
      stock: parseInt(form.stock) || 0,
      categoryId: form.categoryId,
      authorName: form.authorName,
      ...(newCoverUrl && { coverImage: newCoverUrl }),
    };
    const res = await dispatch(updateBook(payload));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success('Book updated successfully!');
      navigate('/dashboard/author/books');
    } else {
      toast.error(res.payload || 'Update failed');
    }
  };

  if (loading && !selectedBook) return (
    <div className="flex items-center justify-center min-h-[60vh] text-white">
      <p className="text-slate-400">Loading book...</p>
    </div>
  );

  if (!loading && !selectedBook) return (
    <div className="flex items-center justify-center min-h-[60vh] text-white">
      <p className="text-slate-400">Book not found. <Link to="/dashboard/author/books" className="text-violet-400 hover:text-violet-300">Go back</Link></p>
    </div>
  );

  return (
    <div className="text-white space-y-5 max-w-4xl">
      <div className="flex items-center gap-3">
        <Link to="/dashboard/author/books" className="text-slate-400 hover:text-slate-200 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </Link>
        <div>
          <h2 className="text-xl font-bold">Edit Book</h2>
          <p className="text-slate-400 text-sm mt-0.5">Update your book details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        {/* Cover */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sticky top-20">
            <h3 className="text-white font-semibold mb-4">Cover Image</h3>
            <label className="cursor-pointer block">
              <div className={`aspect-[3/4] rounded-xl overflow-hidden border-2 border-dashed transition ${coverPreview ? 'border-violet-500' : 'border-slate-700 hover:border-violet-500'} flex items-center justify-center bg-slate-800`}>
                {uploadingCover ? (
                  <p className="text-slate-400 text-sm">Uploading...</p>
                ) : coverPreview ? (
                  <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-6">
                    <svg className="w-10 h-10 text-slate-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <p className="text-slate-400 text-sm">Click to change cover</p>
                  </div>
                )}
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handleCover} disabled={uploadingCover} />
            </label>
            {selectedBook && (
              <div className="mt-4 pt-4 border-t border-slate-800 space-y-1">
                <p className="text-slate-500 text-xs">Status: <span className="text-slate-300 capitalize">{selectedBook.status}</span></p>
                <p className="text-slate-500 text-xs">Created: {new Date(selectedBook.createdAt).toLocaleDateString()}</p>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-white font-semibold">Book Details</h3>

          <InputField label="Book Title" name="title" value={form.title} onChange={handleChange} required />
          <InputField label="Author Name" name="authorName" value={form.authorName} onChange={handleChange} />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-slate-400 font-medium">Category</label>
              <select name="categoryId" value={form.categoryId} onChange={handleChange}
                className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition">
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <InputField label="Price ($)" type="number" name="price" value={form.price} onChange={handleChange} />
          </div>

          <InputField label="Stock" type="number" name="stock" value={form.stock} onChange={handleChange} />

          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400 font-medium">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={5}
              className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition resize-none" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading || uploadingCover}
              className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <Link to="/dashboard/author/books" className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold py-3 rounded-xl transition text-center">
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
