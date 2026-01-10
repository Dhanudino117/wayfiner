import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ItineraryView from "../components/ItineraryView";
import { Sparkles, Calendar, MapPin, DollarSign, Activity } from "lucide-react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE ||"https://wayfinerbackend.vercel.app";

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
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(tag)
        ? f.interests.filter((i) => i !== tag)
        : [...f.interests, tag],
    }));
  }

  // Generate itinerary
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPlan(null);

    try {
      const res = await axios.post(
        `${API_BASE}/api/plan`,
        form,
        { withCredentials: true }
      );

      if (!res.data.ok) {
        throw new Error(res.data.errors?.join(", ") || "Failed to plan");
      }

      setPlan(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  // Save trip
  async function saveTrip() {
    if (!user) {
      navigate("/login");
      return;
    }

    setSaving(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/trips`,
        {
          destination: plan.destination,
          startDate: plan.startDate,
          endDate: plan.endDate,
          plan,
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Failed to save trip"
      );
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
            Tell us where you want to go, and our AI will build a personalized,
            minute-by-minute itinerary just for you.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-10"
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
                    onChange={(e) =>
                      setForm({ ...form, destination: e.target.value })
                    }
                    required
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
                    onChange={(e) =>
                      setForm({ ...form, travelers: Number(e.target.value) })
                    }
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
                      onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                      <Calendar className="w-4 h-4 text-blue-500" /> End Date
                    </label>
                    <Input
                      type="date"
                      value={form.endDate}
                      onChange={(e) =>
                        setForm({ ...form, endDate: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                      <DollarSign className="w-4 h-4 text-blue-500" /> Budget
                    </label>
                    <select
                      className="w-full px-3 py-2 border rounded-lg"
                      value={form.budgetLevel}
                      onChange={(e) =>
                        setForm({ ...form, budgetLevel: e.target.value })
                      }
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
                      className="w-full px-3 py-2 border rounded-lg"
                      value={form.pace}
                      onChange={(e) =>
                        setForm({ ...form, pace: e.target.value })
                      }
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
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Interests & Activities
              </label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`px-4 py-2 rounded-full text-sm ${
                      form.interests.includes(tag)
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="w-full py-4">
              Generate Itinerary 🚀
            </Button>
          </form>
        </motion.div>

        {error && (
          <div className="mt-8 text-center text-red-600">{error}</div>
        )}

        {plan && (
          <div className="mt-20">
            <ItineraryView
              plan={plan}
              onSave={user ? saveTrip : null}
              isSaving={saving}
            />
          </div>
        )}
      </div>
    </div>
  );
}
