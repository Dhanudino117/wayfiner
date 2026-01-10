import { motion } from "framer-motion";
import jsPDF from "jspdf";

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

  const downloadPDF = () => {
  if (!plan) return;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.width;
  let y = 20;

  // ===== COLORS =====
  const primary = [33, 37, 41];      // Dark gray
  const secondary = [90, 99, 110];   // Muted gray
  const accent = [30, 64, 175];      // Professional blue
  const soft = [120, 120, 120];

  // ===== TITLE =====
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(...primary);
  doc.text(plan.destination, pageWidth / 2, y, { align: "center" });

  y += 8;

  // ===== SUBTITLE / META =====
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...secondary);
  doc.text(
    `${plan.startDate} – ${plan.endDate}  |  ${plan.budgetLevel} Budget  |  ${plan.pace} Pace`,
    pageWidth / 2,
    y,
    { align: "center" }
  );

  y += 12;

  // Divider
  doc.setDrawColor(220, 220, 220);
  doc.line(14, y, pageWidth - 14, y);
  y += 10;

  // ===== ITINERARY =====
  plan.days?.forEach((day, index) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }

    // Day Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.setTextColor(...accent);
    doc.text(`Day ${index + 1}`, 14, y);

    doc.setFontSize(10);
    doc.setTextColor(...soft);
    doc.text(day.date, pageWidth - 14, y, { align: "right" });

    y += 6;

    // Day Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...primary);
    const titleLines = doc.splitTextToSize(day.title, 180);
    doc.text(titleLines, 14, y);
    y += titleLines.length * 6 + 4;

    // Activities block
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...secondary);

    const renderSection = (label, content) => {
      if (!content) return;
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...primary);
      doc.text(label, 14, y);
      y += 4;

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...secondary);
      const lines = doc.splitTextToSize(content, 175);
      doc.text(lines, 18, y);
      y += lines.length * 5 + 3;
    };

    renderSection("Morning", day.morning);
    renderSection("Afternoon", day.afternoon);
    renderSection("Evening", day.evening);

    // Food Suggestions
    if (day.foodSuggestions?.length) {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...accent);
      doc.text("Food & Dining", 14, y);
      y += 4;

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...secondary);
      day.foodSuggestions.forEach(food => {
        const foodLines = doc.splitTextToSize(`• ${food}`, 170);
        doc.text(foodLines, 18, y);
        y += foodLines.length * 5;
      });
      y += 4;
    }

    // Tips
    if (day.tips?.length) {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...accent);
      doc.text("Pro Tips", 14, y);
      y += 4;

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...secondary);
      day.tips.forEach(tip => {
        const tipLines = doc.splitTextToSize(`• ${tip}`, 170);
        doc.text(tipLines, 18, y);
        y += tipLines.length * 5;
      });
      y += 4;
    }

    // Section divider
    doc.setDrawColor(230, 230, 230);
    doc.line(14, y, pageWidth - 14, y);
    y += 10;
  });

  doc.save(`Trip_to_${plan.destination.replace(/\s+/g, "_")}.pdf`);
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
        
        <div className="flex flex-wrap gap-2">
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
            onClick={downloadPDF}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
          >
            Download PDF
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
