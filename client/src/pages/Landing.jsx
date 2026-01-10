import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Globe, 
  Calendar, 
  MapPin, 
  Zap, 
  Shield, 
  Clock, 
  Users,
  ArrowRight,
  Check,
  Star
} from 'lucide-react';
import Button from '../components/ui/Button';

export default function Landing() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Planning',
      description: 'Advanced AI creates personalized itineraries tailored to your preferences and budget'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Explore destinations worldwide with real-time data and local insights'
    },
    {
      icon: Clock,
      title: 'Instant Generation',
      description: 'Get detailed day-by-day plans in seconds, not hours'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your travel plans and data are encrypted and protected'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Optimized timing for attractions, restaurants, and activities'
    },
    {
      icon: Users,
      title: 'Group-Friendly',
      description: 'Perfect for solo travelers, couples, families, or groups'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Travel Blogger',
      content: 'Wayfiner transformed how I plan trips. What used to take days now takes minutes!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Digital Nomad',
      content: 'The AI suggestions are incredibly accurate. It feels like having a local guide.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Adventure Seeker',
      content: 'Best travel planning tool I\'ve ever used. The itineraries are spot-on!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-8 shadow-lg">
              <Zap className="w-4 h-4" />
              <span>Powered by Advanced AI</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
              Plan Your Dream Trip
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                In Seconds
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Experience the future of travel planning. Our AI creates personalized, 
              detailed itineraries that match your style, budget, and interests.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/home">
                <Button 
                  size="lg" 
                  className="px-8 py-4 text-lg shadow-2xl shadow-blue-500/50 hover:shadow-blue-600/60 transition-all transform hover:scale-105"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/about#how-it-works">
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="px-8 py-4 text-lg"
                >
                  See How It Works
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-slate-600">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 border-2 border-white"></div>
                  ))}
                </div>
                <span className="text-sm font-medium">10,000+ travelers</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2 text-sm font-medium">4.9/5 rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Everything You Need to Plan
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Powerful features designed to make travel planning effortless and enjoyable
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-white to-blue-50/50 p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Simple. Fast. Personalized.
            </h2>
            <p className="text-xl text-slate-600">
              Get your perfect itinerary in three easy steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Tell Us Your Plans', desc: 'Share your destination, dates, and preferences' },
              { step: '02', title: 'AI Does the Magic', desc: 'Our AI creates a personalized itinerary instantly' },
              { step: '03', title: 'Explore & Enjoy', desc: 'Get detailed plans and start your adventure' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="text-7xl font-bold text-blue-100 mb-4">{item.step}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 text-lg">{item.desc}</p>
                {index < 2 && (
                  <ArrowRight className="hidden md:block absolute top-12 -right-4 w-8 h-8 text-blue-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Loved by Travelers Worldwide
            </h2>
            <p className="text-xl text-slate-600">
              See what our users have to say
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-white to-blue-50/30 p-8 rounded-2xl border border-slate-200 shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl text-blue-100 mb-10">
              Join thousands of travelers who plan smarter with Wayfiner
            </p>
            <Link to="/home">
              <Button 
                size="lg" 
                className="bg-white mx-auto !text-black hover:bg-white px-10 py-5 text-xl shadow-2xl transform hover:scale-105 transition-all"
              >
                Get Started Now
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </Link>
            <p className="mt-6 text-blue-100 text-sm">
              No credit card required • Free forever
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
