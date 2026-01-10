import clsx from 'clsx';

export default function Input({ label, error, className, ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
      <input
        className={clsx(
          "w-full px-3 py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all",
          error 
            ? "border-red-300 focus:ring-red-100" 
            : "border-slate-200 focus:border-blue-500 focus:ring-blue-100",
          className
        )}
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
