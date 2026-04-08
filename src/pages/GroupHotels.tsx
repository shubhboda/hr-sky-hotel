import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, Calendar, Users, ChevronRight, Utensils, X, Star, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

interface Hotel {
  id: string;
  name: string;
  area: string;
  city: string;
  price: number;
  image: string;
}

const HOTEL_DATA: Record<string, Record<string, Hotel[]>> = {
  Ahmedabad: {
    'CG Road / SG Highway': [
      { id: 'a1', name: 'Hotel HR Grand', area: 'CG Road', city: 'Ahmedabad', price: 3500, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a2', name: 'Hotel HR Fortune', area: 'Gota', city: 'Ahmedabad', price: 2800, image: 'https://images.unsplash.com/photo-1551882547-ff43c63efe81?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a3', name: 'Hotel Lemon', area: 'Gota', city: 'Ahmedabad', price: 2200, image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074&auto=format&fit=crop' },
    ],
    'Bopal': [
      { id: 'a4', name: 'Hotel HR Gold', area: 'Bopal', city: 'Ahmedabad', price: 3200, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop' },
    ],
    'Chandkheda': [
      { id: 'a5', name: 'Hotel HR Comfort', area: 'Chandkheda', city: 'Ahmedabad', price: 2500, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a6', name: 'Hotel Vistara', area: 'Chandkheda', city: 'Ahmedabad', price: 3000, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop' },
    ],
    'Naroda': [
      { id: 'a7', name: 'Hotel HR Prime', area: 'Naroda', city: 'Ahmedabad', price: 2400, image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=2066&auto=format&fit=crop' },
      { id: 'a8', name: 'Hotel HR Plaza', area: 'Naroda', city: 'Ahmedabad', price: 2100, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a9', name: 'Hotel HR Icon', area: 'Naroda', city: 'Ahmedabad', price: 2600, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop' },
    ],
    'Nava Naroda': [
      { id: 'a10', name: 'Hotel HR 1st', area: 'Nava Naroda', city: 'Ahmedabad', price: 1800, image: 'https://images.unsplash.com/photo-1512918766671-ad650b9b732d?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a11', name: 'Hotel Fortune', area: 'Nava Naroda', city: 'Ahmedabad', price: 2000, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2071&auto=format&fit=crop' },
    ],
    'Nikol / Vastral': [
      { id: 'a12', name: 'Hotel HR Sky', area: 'Nikol', city: 'Ahmedabad', price: 3500, image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a13', name: 'Hotel HR King', area: 'Vastral', city: 'Ahmedabad', price: 2800, image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070&auto=format&fit=crop' },
    ],
    'Asarwa Railway Station': [
      { id: 'a14', name: 'Hotel German', area: 'Asarwa', city: 'Ahmedabad', price: 1500, image: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=2070&auto=format&fit=crop' },
      { id: 'a15', name: 'Hotel Shree Anjani', area: 'Asarwa', city: 'Ahmedabad', price: 1200, image: 'https://images.unsplash.com/photo-1551133990-7ccc23b9976d?q=80&w=2070&auto=format&fit=crop' },
    ],
  },
  Gandhinagar: {
    'Kudasan': [
      { id: 'g1', name: 'Hotel Lemon', area: 'Kudasan', city: 'Gandhinagar', price: 2200, image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074&auto=format&fit=crop' },
      { id: 'g2', name: 'Hotel HR', area: 'Kudasan', city: 'Gandhinagar', price: 2500, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop' },
      { id: 'g3', name: 'Hotel Paris', area: 'Kudasan', city: 'Gandhinagar', price: 3000, image: 'https://images.unsplash.com/photo-1551882547-ff43c63efe81?q=80&w=2070&auto=format&fit=crop' },
      { id: 'g4', name: 'Hotel Lemzon', area: 'Kudasan', city: 'Gandhinagar', price: 2000, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop' },
    ],
    'Reliance Chokdi / Sargasan': [
      { id: 'g5', name: 'Hotel German', area: 'Sargasan', city: 'Gandhinagar', price: 1800, image: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=2070&auto=format&fit=crop' },
      { id: 'g6', name: 'Hotel HR Town', area: 'Sargasan', city: 'Gandhinagar', price: 2400, image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=2066&auto=format&fit=crop' },
    ],
  },
};

const MENU_DATA = {
  Starters: [
    { name: 'Paneer Tikka', price: 280, desc: 'Clay oven roasted cottage cheese with spices' },
    { name: 'Hara Bhara Kabab', price: 220, desc: 'Spinach and green pea patties' },
    { name: 'Crispy Corn', price: 180, desc: 'Deep fried sweet corn with chili and garlic' },
  ],
  'Main Course': [
    { name: 'Paneer Butter Masala', price: 320, desc: 'Rich and creamy tomato based gravy' },
    { name: 'Dal Tadka', price: 240, desc: 'Yellow lentils tempered with cumin and garlic' },
    { name: 'Veg Hyderabadi Biryani', price: 280, desc: 'Fragrant basmati rice with seasonal vegetables' },
  ],
  Beverages: [
    { name: 'Masala Chaas', price: 60, desc: 'Spiced buttermilk' },
    { name: 'Fresh Lime Soda', price: 90, desc: 'Sweet or salted' },
    { name: 'Cold Coffee', price: 150, desc: 'Rich and creamy with ice cream' },
  ],
  Desserts: [
    { name: 'Gulab Jamun', price: 120, desc: 'Warm milk dumplings in sugar syrup' },
    { name: 'Sizzling Brownie', price: 250, desc: 'With vanilla ice cream and chocolate sauce' },
    { name: 'Kulfi Falooda', price: 180, desc: 'Traditional Indian ice cream with vermicelli' },
  ],
};

const GroupHotels = () => {
  const [selectedCity, setSelectedCity] = useState('Ahmedabad');
  const [isLoading, setIsLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState<Hotel | null>(null);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-india-navy/80 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="HR SKY Group"
        />
        <div className="relative z-20 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4"
          >
            <span className="bg-india-saffron text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
              India's Pride
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6"
          >
            HR SKY <span className="text-india-saffron">Group</span> Hotels
          </motion.h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto font-light">
            Experience world-class hospitality across Gujarat's most vibrant cities.
          </p>
        </div>
      </section>

      {/* Booking Filter Section */}
      <section className="container mx-auto px-6 -mt-16 relative z-30">
        <div className="bg-white shadow-2xl rounded-3xl p-8 md:p-12 border-t-4 border-india-saffron">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-india-navy/40 flex items-center">
                <MapPin size={12} className="mr-2 text-india-saffron" /> Select City
              </label>
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-india-navy font-medium focus:outline-none focus:ring-2 focus:ring-india-saffron/20"
              >
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Gandhinagar">Gandhinagar</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-india-navy/40 flex items-center">
                <Calendar size={12} className="mr-2 text-india-saffron" /> Check In
              </label>
              <input type="date" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-india-navy font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-india-navy/40 flex items-center">
                <Calendar size={12} className="mr-2 text-india-saffron" /> Check Out
              </label>
              <input type="date" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-india-navy font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-india-navy/40 flex items-center">
                <Users size={12} className="mr-2 text-india-saffron" /> Guests
              </label>
              <select className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-india-navy font-medium">
                <option>1 Guest</option>
                <option selected>2 Guests</option>
                <option>3 Guests</option>
                <option>4+ Guests</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Listings */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-serif text-india-navy mb-2">Hotels in {selectedCity}</h2>
            <div className="w-20 h-1 bg-india-green"></div>
          </div>
          <div className="hidden md:flex items-center space-x-2 text-india-navy/40 text-sm">
            <Search size={16} />
            <span>Showing all available properties</span>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse space-y-4">
                <div className="bg-gray-100 aspect-video rounded-3xl"></div>
                <div className="h-6 bg-gray-100 rounded w-3/4"></div>
                <div className="h-4 bg-gray-100 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-20">
            {Object.entries(HOTEL_DATA[selectedCity]).map(([area, hotels]) => (
              <div key={area}>
                <h3 className="text-xl font-bold text-india-navy mb-8 flex items-center">
                  <span className="w-8 h-px bg-india-saffron mr-4"></span>
                  {area}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {hotels.map((hotel) => (
                    <motion.div
                      key={hotel.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="group bg-white rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-50"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={hotel.image} 
                          alt={hotel.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 text-india-saffron">
                          <Star size={12} fill="currentColor" />
                          <span className="text-[10px] font-bold">4.5</span>
                        </div>
                      </div>
                      <div className="p-8">
                        <div className="flex items-center text-india-green text-[10px] font-bold uppercase tracking-widest mb-2">
                          <MapPin size={12} className="mr-1" /> {hotel.area}
                        </div>
                        <h4 className="text-2xl font-serif text-india-navy mb-4">{hotel.name}</h4>
                        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                          <div>
                            <span className="text-india-navy/40 text-[10px] uppercase tracking-widest block">Per Night</span>
                            <span className="text-xl font-bold text-india-navy">{formatCurrency(hotel.price)}</span>
                          </div>
                          <button 
                            onClick={() => setShowBookingModal(hotel)}
                            className="bg-india-saffron text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-india-navy transition-colors flex items-center"
                          >
                            Book Now <ChevronRight size={14} className="ml-1" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Restaurant Section */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
                  alt="Restaurant Sky"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-india-green text-white p-10 rounded-[2rem] shadow-xl hidden md:block">
                <Utensils size={40} className="mb-4" />
                <h4 className="text-2xl font-serif mb-2">Authentic Flavors</h4>
                <p className="text-white/70 text-sm font-light">Crafted by master chefs</p>
              </div>
            </motion.div>

            <div className="space-y-8">
              <div className="inline-block bg-india-saffron/10 text-india-saffron px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                Fine Dining
              </div>
              <h2 className="text-6xl font-serif text-india-navy leading-tight">
                Restaurant <span className="text-india-green italic">Sky</span>
              </h2>
              <p className="text-india-navy/60 text-lg font-light leading-relaxed">
                Delicious food with premium experience. Our multi-cuisine restaurant 
                offers a journey through the finest culinary traditions of India and beyond.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                {['Premium Ambiance', 'Master Chefs', 'Fresh Ingredients', 'Skyline Views'].map((item) => (
                  <div key={item} className="flex items-center space-x-3 text-india-navy/80">
                    <div className="w-2 h-2 rounded-full bg-india-green"></div>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-8">
                <button 
                  onClick={() => setShowMenu(true)}
                  className="bg-india-navy text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-india-saffron transition-all flex items-center group"
                >
                  View Menu <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Modal */}
      <AnimatePresence>
        {showMenu && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMenu(false)}
              className="absolute inset-0 bg-india-navy/90 backdrop-blur-sm"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-4xl max-h-[80vh] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-8 md:p-12 border-b border-gray-100 flex justify-between items-center bg-india-saffron text-white">
                <div>
                  <h3 className="text-3xl font-serif">Restaurant Sky Menu</h3>
                  <p className="text-white/80 text-sm font-light tracking-widest uppercase mt-1">Culinary Excellence</p>
                </div>
                <button onClick={() => setShowMenu(false)} className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-grow overflow-y-auto p-8 md:p-12 space-y-12">
                {Object.entries(MENU_DATA).map(([category, items]) => (
                  <div key={category}>
                    <h4 className="text-india-green text-xs font-bold uppercase tracking-[0.3em] mb-8 flex items-center">
                      <span className="w-12 h-px bg-india-green/20 mr-4"></span>
                      {category}
                    </h4>
                    <div className="grid md:grid-cols-2 gap-8">
                      {items.map((item) => (
                        <div key={item.name} className="flex justify-between items-start group">
                          <div>
                            <h5 className="text-india-navy font-bold group-hover:text-india-saffron transition-colors">{item.name}</h5>
                            <p className="text-india-navy/40 text-xs mt-1">{item.desc}</p>
                          </div>
                          <span className="text-india-navy font-bold">₹{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBookingModal(null)}
              className="absolute inset-0 bg-india-navy/90 backdrop-blur-sm"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <div className="p-10 text-center">
                <div className="w-20 h-20 bg-india-green/10 rounded-full flex items-center justify-center text-india-green mx-auto mb-6">
                  <Star size={32} />
                </div>
                <h3 className="text-3xl font-serif text-india-navy mb-2">Confirm Booking</h3>
                <p className="text-india-navy/40 text-sm mb-8">You are booking your stay at</p>
                <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                  <h4 className="text-xl font-bold text-india-navy">{showBookingModal.name}</h4>
                  <p className="text-india-green text-xs font-bold uppercase tracking-widest mt-1">{showBookingModal.area}, {showBookingModal.city}</p>
                </div>
                <div className="space-y-4 mb-10">
                  <div className="flex justify-between text-sm">
                    <span className="text-india-navy/40">Price per night</span>
                    <span className="text-india-navy font-bold">{formatCurrency(showBookingModal.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-india-navy/40">Service Tax</span>
                    <span className="text-india-navy font-bold">₹250</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowBookingModal(null)}
                  className="btn-luxury w-full bg-india-saffron hover:bg-india-navy text-white"
                >
                  Confirm Reservation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GroupHotels;
