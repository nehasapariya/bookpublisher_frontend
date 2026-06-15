import { useState } from 'react';
import toast from 'react-hot-toast';

const FAQS = [
  { q: 'How do I track my order?', a: 'Go to My Orders and click on any order to see its current status and tracking information.' },
  { q: 'Can I cancel or return an order?', a: 'Orders can be cancelled within 24 hours of placement. For returns, contact support within 7 days of delivery.' },
  { q: 'How do I download my invoice?', a: 'Open the order details page and click the "Download Invoice" button at the bottom.' },
  { q: 'How do I write a review?', a: 'Navigate to any book detail page and click "Write Review", or go to My Reviews and submit from there.' },
  { q: 'How do I update my profile?', a: 'Go to My Profile and click "Edit Profile" to update your personal information.' },
  { q: 'What payment methods are accepted?', a: 'We accept all major credit/debit cards including Visa, Mastercard, and American Express.' },
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success('Support ticket submitted! We will respond within 24 hours.');
    setForm({ subject: '', message: '' });
  };

  return (
    <div className="text-white space-y-6">
      <h2 className="text-xl font-bold">Support & Help</h2>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* FAQ */}
        <div>
          <h3 className="text-white font-semibold mb-4">Frequently Asked Questions</h3>
          <div className="flex flex-col gap-2">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-800/50 transition">
                  <span className="text-slate-200 text-sm font-medium">{faq.q}</span>
                  <svg className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 border-t border-slate-800">
                    <p className="text-slate-400 text-sm leading-relaxed pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Support</h3>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Email', value: 'support@bookpublisher.com' },
                { icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', label: 'Live Chat', value: 'Available 9am-6pm' },
                { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Response Time', value: 'Within 24 hours' },
              ].map((c) => (
                <div key={c.label} className="bg-slate-800 rounded-lg p-3 text-center">
                  <svg className="w-5 h-5 text-indigo-400 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={c.icon} />
                  </svg>
                  <p className="text-slate-400 text-xs">{c.label}</p>
                  <p className="text-slate-300 text-xs font-medium mt-0.5">{c.value}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Subject</label>
                <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What do you need help with?" required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Message</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4} placeholder="Describe your issue in detail..." required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg transition">
                {loading ? 'Sending...' : 'Submit Ticket'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
