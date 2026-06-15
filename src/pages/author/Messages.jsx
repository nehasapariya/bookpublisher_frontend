import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { setSelectedMessage, sendMessage } from '../../store/slices/authorSlice';

const ROLE_COLOR = { admin: 'bg-red-600', vendor: 'bg-amber-600' };

export default function Messages() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { messages, selectedMessage } = useSelector((s) => s.author);
  const [reply, setReply] = useState('');
  const [composing, setComposing] = useState(false);
  const [composeForm, setComposeForm] = useState({ to: 'Admin Team', subject: '', message: '' });

  const handleOpen = (msgId) => {
    dispatch(setSelectedMessage(msgId));
    navigate(`/dashboard/author/messages/${msgId}`);
  };

  const handleReply = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    toast.success('Reply sent!');
    setReply('');
  };

  const handleCompose = (e) => {
    e.preventDefault();
    dispatch(sendMessage({ from: 'You', avatar: 'ME', role: 'author', subject: composeForm.subject, preview: composeForm.message, to: composeForm.to }));
    toast.success('Message sent!');
    setComposing(false);
    setComposeForm({ to: 'Admin Team', subject: '', message: '' });
  };

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="text-white h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold">Messages</h2>
          {unread > 0 && <span className="bg-rose-600 text-white text-xs px-2 py-0.5 rounded-full">{unread} new</span>}
        </div>
        <button onClick={() => setComposing(true)} className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Compose
        </button>
      </div>

      <div className="grid lg:grid-cols-5 gap-5 h-[90%]">
        {/* Inbox List */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Inbox ({messages.length})</p>
          </div>
          <div className="divide-y divide-slate-800">
            {messages.map((msg) => (
              <button key={msg.id} onClick={() => handleOpen(msg.id)}
                className={`w-full text-left px-4 py-4 hover:bg-slate-800 transition ${selectedMessage?.id === msg.id ? 'bg-slate-800' : ''} ${!msg.read ? 'border-l-2 border-violet-500' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 ${ROLE_COLOR[msg.role] || 'bg-indigo-600'} rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                    {msg.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className={`text-sm truncate ${msg.read ? 'text-slate-400' : 'text-white font-semibold'}`}>{msg.from}</p>
                      <span className="text-slate-600 text-xs flex-shrink-0 ml-2">{msg.time}</span>
                    </div>
                    <p className={`text-xs truncate mt-0.5 ${msg.read ? 'text-slate-500' : 'text-slate-300'}`}>{msg.subject}</p>
                    <p className="text-slate-600 text-xs truncate mt-0.5">{msg.preview}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Thread */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col">
          {selectedMessage ? (
            <>
              <div className="px-5 py-4 border-b border-slate-800">
                <h3 className="text-white font-semibold">{selectedMessage.subject}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`w-6 h-6 ${ROLE_COLOR[selectedMessage.role] || 'bg-indigo-600'} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                    {selectedMessage.avatar}
                  </div>
                  <span className="text-slate-400 text-sm">{selectedMessage.from}</span>
                  <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full capitalize">{selectedMessage.role}</span>
                  <span className="text-slate-600 text-xs ml-auto">{selectedMessage.time}</span>
                </div>
              </div>
              <div className="flex-1 p-5 overflow-y-auto">
                <p className="text-slate-300 leading-relaxed">{selectedMessage.preview}</p>
              </div>
              <div className="p-4 border-t border-slate-800">
                <form onSubmit={handleReply} className="flex gap-3">
                  <input value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply..."
                    className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-violet-500 transition" />
                  <button type="submit" className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition">
                    Send
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-12 h-12 text-slate-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <p className="text-slate-500 text-sm">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      {composing && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold">New Message</h3>
              <button onClick={() => setComposing(false)} className="text-slate-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleCompose} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">To</label>
                <select value={composeForm.to} onChange={(e) => setComposeForm({ ...composeForm, to: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition">
                  <option>Admin Team</option>
                  <option>Vendor Pro</option>
                  <option>BookVendor Inc</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Subject</label>
                <input value={composeForm.subject} onChange={(e) => setComposeForm({ ...composeForm, subject: e.target.value })} required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Message</label>
                <textarea value={composeForm.message} onChange={(e) => setComposeForm({ ...composeForm, message: e.target.value })} rows={4} required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition resize-none" />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-2.5 rounded-xl transition">Send Message</button>
                <button type="button" onClick={() => setComposing(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
