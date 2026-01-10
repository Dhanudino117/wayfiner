import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ItineraryView from "../components/ItineraryView";
import { Sparkles, Calendar, MapPin, DollarSign, Activity } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: 2,
    interests: [],
    budgetLevel: "medium",
    pace: "balanced",
    extras: "",
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState("");

  const dayCount = useMemo(() => {
    if (!form.startDate || !form.endDate) return 0;
    const s = new Date(form.startDate);
    const e = new Date(form.endDate);
    const ms = e - s;
    return ms >= 0 ? Math.floor(ms / (1000 * 60 * 60 * 24)) + 1 : 0;
  }, [form.startDate, form.endDate]);

  const interestOptions = [
    "history", "museums", "nature", "food", "adventure",
    "beaches", "nightlife", "shopping", "culture", "photography",
  ];

  function toggleInterest(tag) {
    setForm((f) => {
      const has = f.interests.includes(tag);
      return {
        ...f,
        interests: has ? f.interests.filter((i) => i !== tag) : [...f.interests, tag],
      };
    });
  }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPlan(null);
    try {
      const res = await fetch(`${API_BASE}/api/plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.ok) throw new Error((data.errors && data.errors.join(", ")) || "Failed to plan");
      setPlan(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function saveTrip() {
    if (!user) {
      navigate('/login');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/trips`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({
          destination: plan.destination,
          startDate: plan.startDate,
          endDate: plan.endDate,
          plan: plan
        })
      });
      if (!res.ok) throw new Error('Failed to save trip');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-blue-50 to-white pt-20 pb-32 px-4 text-center">
         <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
         >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Powered by AI</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Your next journey, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                perfectly planned.
              </span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
              Tell us where you want to go, and our AI will build a personalized, minute-by-minute itinerary just for you.
            </p>
         </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-24 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2, duration: 0.6 }}
           className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10"
        >
          <form onSubmit={submit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Destination & Travelers */}
              <div className="space-y-6">
                 <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                       <MapPin className="w-4 h-4 text-blue-500" /> Destination
                    </label>
                    <Input
                      placeholder="e.g., Tokyo, Paris, New York"
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      required
                      className="bg-slate-50 border-slate-200"
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                       Travelers
                    </label>
                    <Input
                      type="number"
                      min={1}
                      value={form.travelers}
                      onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })}
                      className="bg-slate-50 border-slate-200"
                    />
                 </div>
              </div>

               {/* Dates */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                       <Calendar className="w-4 h-4 text-blue-500" /> Start Date
                    </label>
                    <Input
                      type="date"
                      value={form.startDate}
                      onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                      required
                      className="bg-slate-50 border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                       <Calendar className="w-4 h-4 text-blue-500" /> End Date
                    </label>
                    <Input
                      type="date"
                      value={form.endDate}
                      onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                      required
                      className="bg-slate-50 border-slate-200"
                    />
                  </div>
                </div>
                
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                          <DollarSign className="w-4 h-4 text-blue-500" /> Budget
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                        value={form.budgetLevel}
                        onChange={(e) => setForm({ ...form, budgetLevel: e.target.value })}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                          <Activity className="w-4 h-4 text-blue-500" /> Pace
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                        value={form.pace}
                        onChange={(e) => setForm({ ...form, pace: e.target.value })}
                      >
                        <option value="chill">Chill</option>
                        <option value="balanced">Balanced</option>
                        <option value="packed">Packed</option>
                      </select>
                    </div>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">Interests & Activities</label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((tag) => {
                  const active = form.interests.includes(tag);
                  return (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        active
                          ? "bg-blue-600 text-white shadow-md shadow-blue-200 transform scale-105"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {tag.charAt(0).toUpperCase() + tag.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>

             <div className="pt-4">
                <Button type="submit" size="lg" className="w-full py-4 text-lg shadow-xl shadow-blue-200" isLoading={loading}>
                   {loading ? "Generating your dream trip..." : "Generate Itinerary 🚀"}
                </Button>
                {dayCount > 0 && <p className="text-center text-sm text-slate-400 mt-4">{dayCount} days selected</p>}
             </div>
          </form>
        </motion.div>
        
        {/* Error */}
        {error && (
          <div className="mt-8 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl max-w-2xl mx-auto text-center">
            {error}
          </div>
        )}

        {/* Plan Output */}
        {plan && (
          <div className="mt-20">
             <div className="flex items-center justify-center mb-10">
                <h2 className="text-3xl font-bold text-slate-900">Your Itinerary</h2>
             </div>
             <ItineraryView plan={plan} onSave={user ? saveTrip : null} isSaving={saving} />
             {!user && (
               <div className="mt-8 text-center bg-blue-50 p-6 rounded-2xl border border-blue-100">
                  <p className="text-blue-800 mb-2 font-medium">Want to save this trip?</p>
                  <p className="text-sm text-blue-600/80 mb-4">Create an account to save your itineraries and access them anytime.</p>
                  <Button variant="secondary" onClick={() => navigate('/register')}>Sign Up to Save</Button>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
}
