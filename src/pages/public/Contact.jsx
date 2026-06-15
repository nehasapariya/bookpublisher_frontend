import { useState } from 'react';
import toast from 'react-hot-toast';

const CONTACT_INFO = [
  { icon: '📧', label: 'Email', value: 'support@bookpublisher.com' },
  { icon: '📞', label: 'Phone', value: '+1 (555) 012-3456' },
  { icon: '📍', label: 'Address', value: '123 Publisher Lane, New York, NY 10001' },
  { icon: '🕐', label: 'Hours', value: 'Mon–Fri, 9am–6pm EST' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="text-white">
      {/* Hero */}
      <section className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-indigo-400">Touch</span></h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Have a question, feedback, or partnership inquiry? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-white mb-2">Contact Information</h2>
            {CONTACT_INFO.map((c) => (
              <div key={c.label} className="flex items-start gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-xl">{c.icon}</span>
                <div>
                  <p className="text-slate-400 text-xs font-medium">{c.label}</p>
                  <p className="text-slate-200 text-sm mt-0.5">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-slate-400">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required
                    className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-slate-400">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required
                    className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us more..." required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition">
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
