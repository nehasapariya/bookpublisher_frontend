import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { updateSettings } from '../../store/slices/adminSlice';
import InputField from '../../components/common/InputField';

const EMAIL_TEMPLATES = [
  { id: 1, name: 'Welcome Email', subject: 'Welcome to BookPublisher!', trigger: 'On user registration' },
  { id: 2, name: 'Order Confirmation', subject: 'Your order has been placed', trigger: 'On order placement' },
  { id: 3, name: 'Book Approved', subject: 'Your book has been approved', trigger: 'On book approval' },
  { id: 4, name: 'Payout Processed', subject: 'Your payout has been processed', trigger: 'On payout' },
  { id: 5, name: 'Password Reset', subject: 'Reset your password', trigger: 'On forgot password' },
];

export default function AdminSettings() {
  const dispatch = useDispatch();
  const { settings } = useSelector((s) => s.admin);
  const [form, setForm] = useState({ ...settings });
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('platform');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    dispatch(updateSettings(form));
    setSaving(false);
    toast.success('Settings saved successfully!');
  };

  const TABS = [
    { id: 'platform', label: 'Platform' },
    { id: 'email', label: 'Email Templates' },
    { id: 'notifications', label: 'Notifications' },
  ];

  return (
    <div className="text-white space-y-5">
      <h2 className="text-xl font-bold">Settings</h2>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-0">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2.5 text-sm font-medium transition border-b-2 -mb-px ${activeTab === t.id ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Platform Settings */}
      {activeTab === 'platform' && (
        <form onSubmit={handleSave} className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-white font-semibold">General Settings</h3>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Platform Name" name="platformName" value={form.platformName} onChange={handleChange} />
              <InputField label="Support Email" type="email" name="supportEmail" value={form.supportEmail} onChange={handleChange} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Max File Size (MB)" type="number" name="maxFileSize" value={form.maxFileSize} onChange={handleChange} />
              <InputField label="Allowed Formats" name="allowedFormats" value={form.allowedFormats} onChange={handleChange} />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-white font-semibold">Platform Controls</h3>
            <div className="flex flex-col gap-4">
              {[
                { name: 'maintenanceMode', label: 'Maintenance Mode', desc: 'Take the platform offline for maintenance', danger: true },
                { name: 'autoApproveBooks', label: 'Auto-Approve Books', desc: 'Automatically approve submitted books without manual review' },
                { name: 'autoApproveVendors', label: 'Auto-Approve Vendors', desc: 'Automatically approve new vendor registrations' },
                { name: 'emailNotifications', label: 'Email Notifications', desc: 'Send automated email notifications to users' },
              ].map((toggle) => (
                <label key={toggle.name} className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${form[toggle.name] ? (toggle.danger ? 'bg-red-950/30 border-red-800' : 'bg-indigo-950/30 border-indigo-800') : 'bg-slate-800/50 border-slate-700'}`}>
                  <div>
                    <p className={`text-sm font-medium ${toggle.danger && form[toggle.name] ? 'text-red-300' : 'text-slate-200'}`}>{toggle.label}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{toggle.desc}</p>
                  </div>
                  <div className={`relative w-11 h-6 rounded-full transition-colors ${form[toggle.name] ? (toggle.danger ? 'bg-red-600' : 'bg-indigo-600') : 'bg-slate-700'}`}>
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form[toggle.name] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    <input type="checkbox" name={toggle.name} checked={form[toggle.name]} onChange={handleChange} className="sr-only" />
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" disabled={saving}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold px-8 py-3 rounded-xl transition">
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      )}

      {/* Email Templates */}
      {activeTab === 'email' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800">
              <p className="text-slate-400 text-sm">Manage automated email templates sent to users</p>
            </div>
            <div className="divide-y divide-slate-800">
              {EMAIL_TEMPLATES.map((t) => (
                <div key={t.id} className="flex items-center justify-between px-5 py-4 hover:bg-slate-800/50 transition">
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{t.subject}</p>
                    <p className="text-slate-600 text-xs mt-0.5">{t.trigger}</p>
                  </div>
                  <button onClick={() => toast.success(`"${t.name}" template editor coming soon`)}
                    className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition">
                    Edit Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <form onSubmit={handleSave} className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-white font-semibold">Notification Preferences</h3>
            <div className="flex flex-col gap-4">
              {[
                { name: 'emailNotifications', label: 'Email Notifications', desc: 'Send email alerts for important events' },
                { name: 'autoApproveBooks', label: 'Book Submission Alerts', desc: 'Notify admin when new books are submitted' },
                { name: 'autoApproveVendors', label: 'Vendor Registration Alerts', desc: 'Notify admin when new vendors register' },
              ].map((toggle) => (
                <label key={toggle.name} className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${form[toggle.name] ? 'bg-indigo-950/30 border-indigo-800' : 'bg-slate-800/50 border-slate-700'}`}>
                  <div>
                    <p className="text-slate-200 text-sm font-medium">{toggle.label}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{toggle.desc}</p>
                  </div>
                  <div className={`relative w-11 h-6 rounded-full transition-colors ${form[toggle.name] ? 'bg-indigo-600' : 'bg-slate-700'}`}>
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form[toggle.name] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    <input type="checkbox" name={toggle.name} checked={form[toggle.name]} onChange={handleChange} className="sr-only" />
                  </div>
                </label>
              ))}
            </div>
          </div>
          <button type="submit" disabled={saving}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold px-8 py-3 rounded-xl transition">
            {saving ? 'Saving...' : 'Save Preferences'}
          </button>
        </form>
      )}
    </div>
  );
}
