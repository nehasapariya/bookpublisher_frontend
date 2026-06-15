import { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { fetchUsers, blockUser, changeUserRole } from '../../store/slices/adminSlice';

const ROLE_STYLE = {
  USER:   'bg-slate-800 text-slate-300 border border-slate-700',
  AUTHOR: 'bg-violet-950 text-violet-300 border border-violet-800',
  VENDOR: 'bg-amber-950 text-amber-300 border border-amber-800',
  ADMIN:  'bg-indigo-950 text-indigo-300 border border-indigo-800',
};

const ROLES = ['All', 'USER', 'AUTHOR', 'VENDOR', 'ADMIN'];

export default function UserManagement() {
  const dispatch = useDispatch();
  const { users, totalUsers, loading } = useSelector((s) => s.admin);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [blockedFilter, setBlockedFilter] = useState('All');
  const [page, setPage] = useState(1);
  const limit = 10;

  const load = useCallback(() => {
    const params = { page, limit };
    if (roleFilter !== 'All') params.role = roleFilter;
    if (blockedFilter === 'Blocked') params.isBlocked = true;
    if (blockedFilter === 'Active') params.isBlocked = false;
    if (search.trim()) params.search = search.trim();
    dispatch(fetchUsers(params));
  }, [dispatch, page, roleFilter, blockedFilter, search]);

  useEffect(() => { load(); }, [load]);

  const handleBlock = async (u) => {
    const res = await dispatch(blockUser(u.id));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.success(`${u.name} ${res.payload.isBlocked ? 'blocked' : 'unblocked'}`);
    } else toast.error(res.payload || 'Failed');
  };

  const handleRoleChange = async (u, role) => {
    if (role === u.role) return;
    const res = await dispatch(changeUserRole({ id: u.id, role }));
    if (res.meta.requestStatus === 'fulfilled') toast.success('Role updated');
    else toast.error(res.payload || 'Failed');
  };

  const totalPages = Math.ceil(totalUsers / limit);

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">User Management</h2>
        <span className="bg-slate-800 px-3 py-1 rounded-lg text-sm text-slate-400">{totalUsers} total users</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name or email..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {ROLES.map((r) => (
            <button key={r} onClick={() => { setRoleFilter(r); setPage(1); }}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition capitalize ${roleFilter === r ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              {r.toLowerCase()}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {['All', 'Active', 'Blocked'].map((s) => (
            <button key={s} onClick={() => { setBlockedFilter(s); setPage(1); }}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition ${blockedFilter === s ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              {s}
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
                <th className="text-left text-slate-400 font-medium px-4 py-3">User</th>
                <th className="text-left text-slate-400 font-medium px-4 py-3">Role</th>
                <th className="text-left text-slate-400 font-medium px-4 py-3">Status</th>
                <th className="text-left text-slate-400 font-medium px-4 py-3">Joined</th>
                <th className="text-center text-slate-400 font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {loading ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">Loading...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">No users found</td></tr>
              ) : users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-slate-200 font-medium">{u.name}</p>
                        <p className="text-slate-500 text-xs">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <select value={u.role} onChange={(e) => handleRoleChange(u, e.target.value)}
                      className="bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-indigo-500 transition">
                      {['USER', 'AUTHOR', 'VENDOR', 'ADMIN'].map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${u.isBlocked ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}`}>
                      {u.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-center">
                    {u.role !== 'ADMIN' && (
                      <button onClick={() => handleBlock(u)}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition ${u.isBlocked ? 'bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border-emerald-800' : 'bg-red-950 hover:bg-red-900 text-red-400 border-red-800'}`}>
                        {u.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-800">
            <p className="text-slate-500 text-xs">Page {page} of {totalPages}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Prev</button>
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
