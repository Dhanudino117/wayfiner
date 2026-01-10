import { motion } from "framer-motion";

export default function ItineraryView({ plan, onSave, isSaving }) {
  const downloadJSON = () => {
    if (!plan) return;
    const blob = new Blob([JSON.stringify(plan, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `trip-${plan.destination}-${plan.startDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            {plan.destination}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {plan.startDate} → {plan.endDate} • {plan.budgetLevel} Budget • {plan.pace} Pace
          </p>
        </div>
        
        <div className="flex gap-2">
          {onSave && (
            <button
              onClick={onSave}
              disabled={isSaving}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Trip"}
            </button>
          )}
          <button
            onClick={downloadJSON}
            className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
          >
            Download JSON
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {plan.days?.map((d, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wide">
                Day {idx + 1}
              </span>
              <span className="text-xs text-slate-400">{d.date}</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight">{d.title}</h3>
            <p className="text-slate-600 text-sm mb-4 line-clamp-3">{d.summary}</p>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              {d.morning && (
                <div className="flex gap-3">
                  <span className="text-lg">🌅</span>
                  <p className="text-sm text-slate-700"><span className="font-medium text-slate-900">Morning:</span> {d.morning}</p>
                </div>
              )}
              {d.afternoon && (
                <div className="flex gap-3">
                  <span className="text-lg">☀️</span>
                  <p className="text-sm text-slate-700"><span className="font-medium text-slate-900">Afternoon:</span> {d.afternoon}</p>
                </div>
              )}
              {d.evening && (
                <div className="flex gap-3">
                  <span className="text-lg">🌙</span>
                  <p className="text-sm text-slate-700"><span className="font-medium text-slate-900">Evening:</span> {d.evening}</p>
                </div>
              )}
            </div>

            {d.foodSuggestions && d.foodSuggestions.length > 0 && (
              <div className="mt-4 bg-orange-50/50 p-3 rounded-lg border border-orange-100">
                <h4 className="text-orange-800 text-xs font-bold uppercase mb-2">Food & Dining</h4>
                <ul className="list-disc list-inside text-xs text-orange-900/80 space-y-1">
                  {d.foodSuggestions.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
            )}
            
             {d.tips && d.tips.length > 0 && (
              <div className="mt-4 bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                <h4 className="text-blue-800 text-xs font-bold uppercase mb-2">Pro Tips</h4>
                <ul className="list-disc list-inside text-xs text-blue-900/80 space-y-1">
                  {d.tips.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
