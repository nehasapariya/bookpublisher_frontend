import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { createBook, uploadCoverImage, uploadBookFile, fetchCategories, clearUploads } from '../../store/slices/authorSlice';
import InputField from '../../components/common/InputField';

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

export default function CreateBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const { categories, loading, uploadingCover, uploadingFile } = useSelector((s) => s.author);

  const [form, setForm] = useState({ title: '', categoryId: '', price: '', stock: '', description: '', authorName: '' });
  const [coverPreview, setCoverPreview] = useState(null);
  const [coverUrl, setCoverUrl] = useState(null);
  const [bookFileUrl, setBookFileUrl] = useState(null);
  const [bookFileName, setBookFileName] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(clearUploads());
  }, [dispatch]);

  useEffect(() => {
    if (categories.length > 0 && !form.categoryId) {
      setForm((f) => ({ ...f, categoryId: categories[0].id }));
    }
  }, [categories]);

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
      setCoverUrl(res.payload);
      toast.success('Cover uploaded');
    }
  };

  const handleBookFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBookFileName(file.name);
    const res = await dispatch(uploadBookFile(file));
    if (res.meta.requestStatus === 'rejected') {
      toast.error(res.payload || 'File upload failed');
    } else {
      setBookFileUrl(res.payload);
      toast.success(`"${file.name}" uploaded`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.categoryId) { toast.error('Please select a category'); return; }

    const payload = {
      title: form.title,
      description: form.description,
      price: parseFloat(form.price) || 0,
      stock: parseInt(form.stock) || 0,
      categoryId: form.categoryId,
      authorName: form.authorName || `${user?.firstName} ${user?.lastName}`.trim(),
      ...(coverUrl && { coverImage: coverUrl }),
      ...(bookFileUrl && { bookFile: bookFileUrl }),
    };

    const res = await dispatch(createBook(payload));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success('Book created successfully!');
      navigate('/dashboard/author/books');
    } else {
      toast.error(res.payload || 'Failed to create book');
    }
  };

  return (
    <div className="text-white space-y-5 max-w-4xl">
      <div className="flex items-center gap-3">
        <Link to="/dashboard/author/books" className="text-slate-400 hover:text-slate-200 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </Link>
        <div>
          <h2 className="text-xl font-bold">Create New Book</h2>
          <p className="text-slate-400 text-sm mt-0.5">Fill in the details to submit your book for review</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        {/* Cover + File Upload */}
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
                    <p className="text-slate-400 text-sm">Click to upload cover</p>
                    <p className="text-slate-600 text-xs mt-1">JPG, PNG, WebP — max 5MB</p>
                  </div>
                )}
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handleCover} disabled={uploadingCover} />
            </label>
            {coverPreview && (
              <button type="button" onClick={() => { setCoverPreview(null); setCoverUrl(null); dispatch(clearUploads()); }}
                className="w-full mt-3 text-xs text-red-400 hover:text-red-300 transition">Remove cover</button>
            )}

            <div className="mt-5">
              <h3 className="text-white font-semibold mb-3">Book File</h3>
              <label className="cursor-pointer block">
                <div className={`border-2 border-dashed rounded-xl p-4 text-center transition ${bookFileName ? 'border-violet-500 bg-violet-950/20' : 'border-slate-700 hover:border-violet-500 bg-slate-800'}`}>
                  {uploadingFile ? (
                    <p className="text-slate-400 text-xs">Uploading...</p>
                  ) : bookFileName ? (
                    <>
                      <svg className="w-6 h-6 text-violet-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      <p className="text-violet-300 text-xs font-medium truncate">{bookFileName}</p>
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6 text-slate-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                      <p className="text-slate-400 text-xs">Upload PDF, EPUB, MOBI</p>
                      <p className="text-slate-600 text-xs mt-1">Max 50MB</p>
                    </>
                  )}
                </div>
                <input type="file" accept=".pdf,.epub,.mobi" className="hidden" onChange={handleBookFile} disabled={uploadingFile} />
              </label>
            </div>
          </div>
        </div>

        {/* Book Details */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-white font-semibold">Book Details</h3>

          <InputField label="Book Title" name="title" value={form.title} onChange={handleChange} placeholder="Enter book title" required />
          <InputField label="Author Name" name="authorName" value={form.authorName} onChange={handleChange} placeholder={`${user?.firstName} ${user?.lastName}`.trim()} />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-slate-400 font-medium">Category</label>
              <select name="categoryId" value={form.categoryId} onChange={handleChange}
                className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition">
                {categories.length === 0 && <option value="">Loading...</option>}
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <InputField label="Price ($)" type="number" name="price" value={form.price} onChange={handleChange} placeholder="19.99" />
          </div>

          <InputField label="Stock" type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="0" />

          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400 font-medium">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={5}
              placeholder="Write a compelling description of your book..."
              className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition resize-none" />
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3">
            <p className="text-slate-400 text-xs">Your book will be submitted for admin review before it becomes visible to readers.</p>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading || uploadingCover || uploadingFile}
              className="flex-1 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition">
              {loading ? 'Submitting...' : 'Submit for Review'}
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
