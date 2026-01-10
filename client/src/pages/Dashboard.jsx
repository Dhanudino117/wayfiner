import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, Calendar, MapPin, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || "https://wayfinerbackend.vercel.app/" || "http://localhost:5000";

export default function Dashboard() {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE}/api/trips`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setTrips(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to fetch trips');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-blue-600" /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Trips</h1>
          <p className="text-slate-500">Manage and view your saved itineraries</p>
        </div>
        <Link to="/home">
           <Button>+ New Trip</Button>
        </Link>
      </div>

      {error && <div className="text-red-500 mb-6">{error}</div>}

      {trips.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">No trips yet</h3>
          <p className="text-slate-500 mb-6 max-w-sm mx-auto">Start exploring the world by creating your first AI-generated itinerary.</p>
          <Link to="/home">
            <Button>Plan a Trip</Button>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <Link key={trip._id} to={`/trips/${trip._id}`} className="group relative bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-1 block">
              <div className="absolute top-6 right-6 text-slate-300 group-hover:text-blue-500 transition-colors">
                <ArrowRight className="w-6 h-6" />
              </div>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{trip.destination}</h3>
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                <Calendar className="w-4 h-4" />
                <span>{trip.startDate} — {trip.endDate}</span>
              </div>
              <div className="border-t border-slate-100 pt-4 flex gap-2">
                <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                  {trip.plan?.days?.length || 0} Days
                </span>
                <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full capitalize">
                   {trip.plan?.budgetLevel || 'Medium'} Budget
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
