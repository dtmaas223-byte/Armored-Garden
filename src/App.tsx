/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Beer, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Phone, 
  Utensils, 
  Star, 
  ChevronDown, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag,
  Zap,
  LayoutGrid,
  Users,
  Gamepad2
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

// --- Data ---
const FEATURED_ITEMS: MenuItem[] = [
  {
    name: "Nashville Hot Chicken",
    description: "Crispy chicken tossed in our signature hot sauce, pickles, and slaw on a brioche bun.",
    price: "$14.99",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800",
    tag: "Fan Favorite"
  },
  {
    name: "Cajun Burger",
    description: "Half-pound beef patty with cajun spices, pepper jack cheese, and roasted jalapeños.",
    price: "$15.50",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    tag: "Signature"
  },
  {
    name: "Chicken Philly Egg Rolls",
    description: "Unique twist on a classic. Thinly sliced chicken, peppers, onions, and melted cheese.",
    price: "$11.99",
    image: "https://images.unsplash.com/photo-1606331123988-97bc1b6ae7ce?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Smoked Wings",
    description: "Jumbo wings smoked in-house and flash-fried. Available in 12 signature sauces.",
    price: "$13.99",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=800",
    tag: "Best Seller"
  },
  {
    name: "Wisconsin Curds",
    description: "Classic beer-battered white cheddar curds served with ranch dipping sauce.",
    price: "$9.50",
    image: "https://images.unsplash.com/photo-1548340748-6d2b0d7c77ec?auto=format&fit=crop&q=80&w=800",
  }
];

const HOURS = [
  { day: "Mon - Thu", time: "11:00 AM - 11:00 PM" },
  { day: "Fri - Sat", time: "11:00 AM - 1:00 AM" },
  { day: "Sunday", time: "11:00 AM - 10:00 PM" }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform">
            <Beer className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase">Armored Gardens</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest text-gray-300">
          <a href="#menu" className="hover:text-brand-red transition-colors">Menu</a>
          <a href="#drinks" className="hover:text-brand-red transition-colors">Drinks</a>
          <a href="#vibe" className="hover:text-brand-red transition-colors">Experience</a>
          <a href="#location" className="hover:text-brand-red transition-colors">Visit</a>
          <button className="btn-primary py-2 px-6 text-sm">Order Online</button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-charcoal border-b border-white/10 p-6 md:hidden flex flex-col gap-6"
          >
            <a href="#menu" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-wider">Menu</a>
            <a href="#drinks" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-wider">Drinks</a>
            <a href="#vibe" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-wider">Experience</a>
            <a href="#location" onClick={() => setIsOpen(false)} className="text-xl font-bold uppercase tracking-wider">Visit</a>
            <button className="btn-primary w-full py-4 text-lg">Order Now</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 md:mb-16">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-2"
    >
      <span className="uppercase tracking-[0.3em] font-black text-xs text-brand-red">Davenport, Iowa</span>
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`font-display text-5xl md:text-7xl font-black uppercase leading-none tracking-tighter ${light ? 'text-white' : 'text-white'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-4 text-sm font-bold uppercase tracking-widest text-white/40 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="relative overflow-x-hidden selection:bg-brand-red selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "alternate" }}
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-red font-black uppercase tracking-[0.3em] text-sm mb-4">Davenport, Iowa</p>
            <h1 className="text-huge mb-8">
              100+ Beers.<br />
              <span className="text-white/20">Great Food.</span><br />
              Unmatched <span className="text-brand-red">Vibe.</span>
            </h1>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
              <a href="#menu" className="btn-secondary w-full sm:w-auto">
                View Menu
              </a>
              <a href="#" className="btn-outline w-full sm:w-auto">
                Order Online
              </a>
            </div>

            <div className="flex items-center gap-12 border-t border-white/10 pt-12">
              <div className="flex flex-col text-left">
                <span className="text-4xl font-black">100+</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Beers on Tap</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-4xl font-black">4.8/5</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Local Rating</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-4xl font-black">9PM+</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Nightlife Hub</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Strip */}
      <section className="bg-brand-red py-8 md:py-12 relative z-30">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
            {[
              { icon: <Beer />, text: "100+ Beers on Tap" },
              { icon: <Star />, text: "Top Local Hangout Spot" },
              { icon: <Users />, text: "Outdoor Patio + Games" },
              { icon: <Zap />, text: "Fast, Fresh, Hand-Crafted" },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 text-white font-display font-bold uppercase tracking-tight text-xl md:text-2xl"
              >
                <span className="p-2 bg-white/20 rounded-lg">{item.icon}</span>
                {item.text}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section id="menu" className="py-24 md:py-32 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="House Favorites" 
            subtitle="Legendary flavors built to pair perfectly with your favorite pour."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group card-glass rounded-3xl overflow-hidden shadow-industrial transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                    referrerPolicy="no-referrer"
                  />
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-brand-red text-white text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full shadow-lg">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2 text-2xl font-black uppercase tracking-tighter">
                    <h3>{item.name}</h3>
                    <span className="text-brand-red">{item.price}</span>
                  </div>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-6 leading-loose">
                    {item.description}
                  </p>
                  <div className="flex flex-col gap-3">
                    <button className="btn-primary w-full shadow-xl">
                      Order Now
                    </button>
                    <p className="text-[9px] text-center uppercase tracking-[0.2em] text-white/30 font-black">
                      Add Fries + Drink for $4.99
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="btn-outline">View Full Menu</button>
          </div>
        </div>
      </section>

      {/* Beer Experience Section */}
      <section id="drinks" className="py-24 md:py-32 relative bg-brand-charcoal overflow-hidden">
        {/* Decorative Tap Lines */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="h-full w-px bg-white ml-8 inline-block" />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <SectionHeading 
              title="100+ Beers On Tap" 
              subtitle="From local Iowa craft favorites to world-renowned classics. We don't just serve beer, we celebrate it."
            />
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="card-glass p-6 rounded-2xl">
                <div className="text-4xl font-black text-brand-red mb-1">24+</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-black">Local Brews</div>
              </div>
              <div className="card-glass p-6 rounded-2xl">
                <div className="text-4xl font-black text-brand-red mb-1">100+</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-black">Total Taps</div>
              </div>
              <div className="card-glass p-6 rounded-2xl">
                <div className="text-4xl font-black text-brand-red mb-1">Weekly</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-black">Rotation</div>
              </div>
              <div className="card-glass p-6 rounded-2xl">
                <div className="text-4xl font-black text-brand-red mb-1">Any</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-black">Taste Samples</div>
              </div>
            </div>

            <button className="btn-primary w-full md:w-auto">Explore Our Tap List</button>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <motion.div 
              whileInView={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="space-y-4"
            >
              <img src="https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=800" className="rounded-3xl h-80 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1571705042748-55fdf1146662?auto=format&fit=crop&q=80&w=800" className="rounded-3xl h-64 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
            </motion.div>
            <motion.div 
              whileInView={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="space-y-4 pt-12"
            >
              <img src="https://images.unsplash.com/photo-1559526323-cb2f2fe2591b?auto=format&fit=crop&q=80&w=800" className="rounded-3xl h-64 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800" className="rounded-3xl h-80 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience / Vibe Section */}
      <section id="vibe" className="py-24 md:py-32 bg-brand-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Eat. Drink. Play." 
            subtitle="Davenport's premier social hub. Whether it's a first date, a group hangout, or watching the big game, the vibe here is unmatched."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 relative h-[500px] rounded-3xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1579600161224-ca582ce0037f?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-xs mb-2">
                  <Gamepad2 size={16} /> Outdoor Patio
                </div>
                <h3 className="font-display text-4xl font-bold uppercase mb-4">The ultimate yard for games</h3>
                <p className="text-gray-300 max-w-lg mb-6">Ping pong, cornhole, and giant Jenga. Our massive patio is designed for social gaming and high-energy hangouts.</p>
                <div className="flex gap-10">
                  <div className="flex flex-col"><span className="text-2xl font-bold text-white">4x</span><span className="text-[10px] text-gray-500 uppercase tracking-widest">Ping Pong Tables</span></div>
                  <div className="flex flex-col"><span className="text-2xl font-bold text-white">10+</span><span className="text-[10px] text-gray-500 uppercase tracking-widest">Cornhole Sets</span></div>
                  <div className="flex flex-col"><span className="text-2xl font-bold text-white">Unlimited</span><span className="text-[10px] text-gray-500 uppercase tracking-widest">Good Times</span></div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-brand-charcoal p-10 rounded-3xl border border-white/5 h-full flex flex-col justify-center">
                <Users className="text-brand-red w-12 h-12 mb-6" />
                <h4 className="font-display text-2xl font-bold uppercase mb-4">Built for the Squad</h4>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Huge communal tables and a sprawling interior. Bring the whole office or the entire friend group. We specialize in group dynamics and high-capacity social events.
                </p>
                <button className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all">
                  Book Event Info <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events / Specials */}
      <section className="py-24 bg-brand-charcoal border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-xs">Don't Miss Out</span>
              <h2 className="font-display text-4xl md:text-6xl font-bold uppercase mt-2">What's Buzzing</h2>
            </div>
            <button className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-2xl text-xs uppercase tracking-widest font-bold transition-all">View Full Event Calendar</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative p-8 rounded-3xl card-glass overflow-hidden group shadow-industrial"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <LayoutGrid size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 bg-brand-red text-white text-[10px] font-black px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-widest">Happening Weekly</div>
                <h3 className="text-3xl font-black uppercase mb-2">Happy Hour Sessions</h3>
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-6 leading-loose">Mon - Fri • 3PM - 6PM • $2 Off All Taps & Shareable Apps</p>
                <p className="text-[10px] text-brand-red font-black uppercase tracking-[0.2em]">Ends this Friday 6PM</p>
              </div>
            </motion.div>

            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="relative p-8 rounded-3xl card-glass overflow-hidden group shadow-industrial"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Users size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 bg-brand-red text-white text-[10px] font-black px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-widest">Local Scene</div>
                <h3 className="text-3xl font-black uppercase mb-2">Downtown Game Night</h3>
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-6 leading-loose">Every Thursday • 7PM • Trivia, Ping Pong Tourneys & DJ</p>
                <p className="text-[10px] text-brand-red font-black uppercase tracking-[0.2em]">Limited Slots Available</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location + Hours */}
      <section id="location" className="py-24 md:py-32 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-center">
          <div>
            <SectionHeading 
              title="Visit the Garden" 
              subtitle="Find us in the heart of downtown Davenport. The beer is cold and the wings are hot."
            />
            
            <div className="space-y-8 mb-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-charcoal flex items-center justify-center border border-brand-red/30 flex-shrink-0">
                  <MapPin className="text-brand-red" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Our Location</h4>
                  <p className="text-xl font-bold">226 W 3rd St<br />Davenport, IA 52801</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-charcoal flex items-center justify-center border border-brand-red/30 flex-shrink-0">
                  <Phone className="text-brand-red" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Call Us</h4>
                  <p className="text-xl font-bold">(563) 555-0123</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-charcoal flex items-center justify-center border border-brand-red/30 flex-shrink-0">
                  <Clock className="text-brand-red" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Operating Hours</h4>
                  <div className="space-y-2">
                    {HOURS.map((h, i) => (
                      <div key={i} className="flex justify-between items-center card-glass p-3 rounded-xl">
                        <span className="font-black text-xs uppercase tracking-widest">{h.day}</span>
                        <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button className="btn-primary w-full md:w-auto">Get Directions</button>
          </div>

          <div className="relative h-[500px] rounded-[2.5rem] overflow-hidden border-8 border-brand-charcoal shadow-2xl">
            {/* Placeholder for Map */}
            <div className="absolute inset-0 bg-gray-900 flex flex-col items-center justify-center text-center p-10">
              <div className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center mb-6 animate-pulse">
                <MapPin className="text-white w-10 h-10" />
              </div>
              <h3 className="font-display text-4xl font-bold uppercase mb-4 tracking-tighter">Downtown Davenport</h3>
              <p className="text-gray-500 text-sm max-w-xs">226 W 3rd St, Davenport, IA<br />Next to the Historic District</p>
              
              {/* Map UI Elements Simulation */}
              <div className="absolute bottom-10 right-10 flex flex-col gap-2">
                <div className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center font-bold text-lg shadow-xl">+</div>
                <div className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center font-bold text-lg shadow-xl">−</div>
              </div>
              
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                {Array.from({ length: 40 }).map((_, i) => (
                   <div key={i} className="absolute border border-white/10" style={{
                     top: `${Math.random() * 100}%`,
                     left: `${Math.random() * 100}%`,
                     width: `${Math.random() * 100}px`,
                     height: `${Math.random() * 100}px`
                   }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 md:py-48 bg-brand-red overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl md:text-8xl font-bold uppercase mb-8 leading-[0.9] tracking-tighter">
              Ready For Your<br />Next Night Out?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-12 font-medium">
              Join the hive. Grab a pint, crush a burger, and dominate the yard.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-secondary w-full sm:w-auto px-12 py-5 text-lg">Order Now</button>
              <button className="bg-black/20 hover:bg-black/30 text-white font-bold py-5 px-12 rounded-2xl transition-all duration-300 active:scale-95 text-lg w-full sm:w-auto">Visit Us Today</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <div className="flex flex-col items-center md:items-start gap-4">
              <a href="#" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center rotate-3">
                  <Beer className="text-white w-6 h-6" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter uppercase">Armored Gardens</span>
              </a>
              <p className="text-gray-500 text-sm">© 2026 Armored Gardens. All Rights Reserved.</p>
            </div>
            
            <div className="flex gap-10 font-bold uppercase tracking-widest text-xs text-gray-400">
              <a href="#" className="hover:text-brand-red transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-red transition-colors">Terms</a>
              <a href="#" className="hover:text-brand-red transition-colors">Careers</a>
              <a href="#" className="hover:text-brand-red transition-colors">Contact</a>
            </div>

            <div className="flex gap-4">
              {['FB', 'IG', 'TW', 'YT'].map((social, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xs font-bold hover:bg-brand-red hover:border-brand-red transition-all">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div className="text-center text-[10px] text-gray-700 uppercase tracking-[0.4em] font-bold">
            Built for Bold Tastemakers
          </div>
        </div>
      </footer>

      {/* Fixed Sticky Order Button (Mobile) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-6 right-6 z-40 md:hidden"
      >
        <button className="btn-primary w-full py-4 shadow-2xl flex items-center justify-center gap-3 text-lg ring-4 ring-brand-dark/50">
          <ShoppingBag size={22} /> Order Now
        </button>
      </motion.div>
    </div>
  );
}

