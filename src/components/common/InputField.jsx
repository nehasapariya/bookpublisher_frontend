const InputField = ({ label, type = 'text', name, value, onChange, placeholder, required }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm text-slate-400 font-medium">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
    />
  </div>
);

export default InputField;
