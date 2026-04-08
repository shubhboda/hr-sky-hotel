import React from 'react';
import { motion } from 'motion/react';
import RoomCard from '../components/RoomCard';
import { Room } from '../types';

const ROOMS: Room[] = [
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
  },
  {
    id: '4',
    name: 'Presidential Zenith Suite',
    description: 'An expansive masterpiece of design. Features multiple bedrooms, a private gym, and a grand piano.',
    price: 500000,
    category: 'Royal Sky Suite',
    amenities: ['Private Gym', 'Grand Piano', 'Helipad Access', '24/7 Butler'],
    images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop'],
    capacity: 6
  }
];

const Rooms = () => {
  return (
    <div className="pt-32 pb-24 bg-background-dark min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-serif text-white mb-6"
          >
            Accommodations
          </motion.h1>
          <p className="text-accent/60 max-w-2xl mx-auto font-light">
            Each of our rooms and suites is a testament to refined elegance, 
            offering a sanctuary of peace high above the vibrant pulse of the city.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rooms;
