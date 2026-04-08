import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Quote } from 'lucide-react';
import Hero from '../components/Hero';
import RoomCard from '../components/RoomCard';
import AIRecommendation from '../components/AIRecommendation';
import { Room } from '../types';

const MOCK_ROOMS: Room[] = [
  {
    id: '1',
    name: 'Deluxe Horizon Room',
    description: 'Breathtaking views of the city skyline with floor-to-ceiling windows and premium Italian marble finishes.',
    price: 35000,
    category: 'Deluxe',
    amenities: ['King Bed', 'City View', 'Mini Bar', 'Smart TV'],
    images: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop'],
    capacity: 2
  },
  {
    id: '2',
    name: 'Executive Sky Suite',
    description: 'Spacious living area with a private balcony overlooking the ocean. Includes exclusive access to the Sky Lounge.',
    price: 75000,
    category: 'Executive Suite',
    amenities: ['King Bed', 'Ocean View', 'Lounge Access', 'Personal Butler'],
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop'],
    capacity: 3
  },
  {
    id: '3',
    name: 'Royal Celestial Suite',
    description: 'The pinnacle of luxury. Features a private infinity pool, cinema room, and 360-degree panoramic views.',
    price: 250000,
    category: 'Royal Sky Suite',
    amenities: ['Private Pool', 'Panoramic View', 'Chef Service', 'Private Elevator'],
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop'],
    capacity: 4
  }
];

const Home = () => {
  return (
    <main className="bg-background-dark">
      <Hero />

      {/* Featured Rooms Section */}
      <section className="py-32 container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-secondary uppercase tracking-[0.4em] text-xs mb-4 block"
          >
            Refined Living
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-serif text-white mb-6"
          >
            Our Signature Accommodations
          </motion.h2>
          <div className="w-24 h-px bg-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {MOCK_ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      {/* AI Recommendation Section */}
      <AIRecommendation rooms={MOCK_ROOMS} />

      {/* Experience Section */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop"
                alt="Luxury Spa"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-80 rounded-2xl overflow-hidden border-8 border-primary hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
                alt="Fine Dining"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <div className="space-y-8">
            <span className="text-secondary uppercase tracking-[0.4em] text-xs block">Unrivaled Amenities</span>
            <h2 className="text-5xl font-serif text-white leading-tight">
              A Symphony of <br />
              <span className="italic text-secondary">Sensory Experiences</span>
            </h2>
            <p className="text-accent/60 font-light leading-relaxed text-lg">
              From our Michelin-starred dining to our world-class holistic spa, 
              every moment at HR SKY is choreographed to perfection. 
              Indulge in the art of fine living where your every whim is anticipated.
            </p>
            <ul className="grid grid-cols-2 gap-6 pt-6">
              {['Sky Infinity Pool', 'Michelin Star Dining', 'Holistic Wellness Spa', 'Private Helipad', '24/7 Personal Butler', 'Exclusive Sky Lounge'].map((item) => (
                <li key={item} className="flex items-center space-x-3 text-accent/80 font-light">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-8">
              <button className="btn-outline-luxury">Discover More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-background-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-white mb-16">Voices of Excellence</h2>
          <div className="max-w-4xl mx-auto italic text-2xl md:text-3xl font-serif text-accent/90 leading-relaxed">
            "An absolute masterpiece of hospitality. The views from the Royal Celestial Suite are beyond words, 
            and the service is simply impeccable. HR SKY isn't just a hotel; it's a destination in itself."
          </div>
          <div className="mt-10 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-secondary">
              <img src="https://i.pravatar.cc/150?u=luxury" alt="Guest" referrerPolicy="no-referrer" />
            </div>
            <span className="text-secondary uppercase tracking-widest text-sm font-bold">Alexander Vance</span>
            <span className="text-accent/40 text-xs uppercase tracking-widest mt-1">Global Traveler</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-32 text-center pb-20"
        >
          <Link to="/group" className="inline-flex items-center space-x-6 group">
            <span className="text-accent/40 uppercase tracking-[0.4em] text-[10px] font-bold group-hover:text-secondary transition-colors">Explore HR SKY Group Hotels</span>
            <div className="w-16 h-px bg-white/10 group-hover:bg-secondary transition-all"></div>
            <ArrowRight className="text-secondary group-hover:translate-x-2 transition-transform" size={20} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default Home;
