import React from 'react';
import { motion } from 'motion/react';
import BookingForm from '../components/BookingForm';
import { Room } from '../types';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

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
  }
];

const Booking = () => {
  const user = auth.currentUser;

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-background-dark min-h-screen">
      <div className="container mx-auto px-6">
        {!user ? (
          <div className="max-w-2xl mx-auto text-center py-20">
            <h1 className="text-5xl font-serif text-white mb-8">Begin Your Journey</h1>
            <p className="text-accent/60 mb-12 font-light text-lg">
              Please sign in to access our exclusive reservation system and begin 
              crafting your perfect stay at HR SKY.
            </p>
            <button onClick={login} className="btn-luxury">
              Sign In with Google
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-20">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl font-serif text-white mb-6"
              >
                Reservations
              </motion.h1>
              <p className="text-accent/60 max-w-2xl mx-auto font-light">
                Secure your sanctuary in the clouds. 
                Complete the details below to confirm your stay.
              </p>
            </div>
            <BookingForm rooms={ROOMS} />
          </>
        )}
      </div>
    </div>
  );
};

export default Booking;
