import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Users, CreditCard, CheckCircle2, Loader2 } from 'lucide-react';
import { format, addDays, differenceInDays } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { auth, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Room, Booking } from '../types';
import { formatCurrency } from '../lib/utils';

interface BookingFormProps {
  rooms: Room[];
}

const BookingForm: React.FC<BookingFormProps> = ({ rooms }) => {
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id || '');
  const [range, setRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(),
    to: addDays(new Date(), 2),
  });
  const [guests, setGuests] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const nights = range.from && range.to ? differenceInDays(range.to, range.from) : 0;
  const totalPrice = selectedRoom ? selectedRoom.price * nights : 0;

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !range.from || !range.to || !selectedRoom) return;

    setIsSubmitting(true);
    try {
      const bookingData: Omit<Booking, 'id'> = {
        userId: auth.currentUser.uid,
        roomId: selectedRoom.id,
        checkIn: range.from.toISOString(),
        checkOut: range.to.toISOString(),
        guests,
        totalPrice,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      await addDoc(collection(db, 'bookings'), {
        ...bookingData,
        createdAt: serverTimestamp(),
      });

      setIsConfirmed(true);
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isConfirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-12 rounded-3xl text-center max-w-2xl mx-auto"
      >
        <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center text-secondary mx-auto mb-8">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-4xl font-serif text-white mb-4">Reservation Confirmed</h2>
        <p className="text-accent/60 font-light mb-8 leading-relaxed">
          Your stay at HR SKY has been successfully reserved. A confirmation email has been sent to your registered address.
        </p>
        <div className="bg-white/5 p-6 rounded-2xl mb-8 text-left space-y-4">
          <div className="flex justify-between">
            <span className="text-accent/40">Room</span>
            <span className="text-white font-medium">{selectedRoom?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-accent/40">Dates</span>
            <span className="text-white font-medium">
              {range.from && format(range.from, 'MMM dd')} - {range.to && format(range.to, 'MMM dd, yyyy')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-accent/40">Total Price</span>
            <span className="text-secondary font-bold">{formatCurrency(totalPrice)}</span>
          </div>
        </div>
        <button onClick={() => window.location.href = '/'} className="btn-luxury w-full">
          Return Home
        </button>
      </motion.div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-12">
      {/* Selection Column */}
      <div className="lg:col-span-2 space-y-12">
        {/* Room Selection */}
        <section>
          <h3 className="text-xl font-serif text-secondary mb-6 flex items-center space-x-3">
            <Users size={20} />
            <span>Select Your Sanctuary</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {rooms.map((room) => (
              <div
                key={room.id}
                onClick={() => setSelectedRoomId(room.id)}
                className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 ${
                  selectedRoomId === room.id
                    ? 'bg-secondary/10 border-secondary'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                <h4 className="text-white font-serif text-lg mb-2">{room.name}</h4>
                <p className="text-accent/40 text-xs uppercase tracking-widest mb-4">{room.category}</p>
                <span className="text-secondary font-bold">{formatCurrency(room.price)} / Night</span>
              </div>
            ))}
          </div>
        </section>

        {/* Date Selection */}
        <section>
          <h3 className="text-xl font-serif text-secondary mb-6 flex items-center space-x-3">
            <CalendarIcon size={20} />
            <span>Choose Your Dates</span>
          </h3>
          <div className="glass p-8 rounded-3xl overflow-hidden flex justify-center">
            <DayPicker
              mode="range"
              selected={range}
              onSelect={(r: any) => setRange(r || { from: undefined, to: undefined })}
              numberOfMonths={2}
              className="luxury-calendar"
              modifiersStyles={{
                selected: { backgroundColor: '#C9A961', color: '#0B1D2A' },
                today: { color: '#C9A961', fontWeight: 'bold' }
              }}
            />
          </div>
        </section>
      </div>

      {/* Summary Column */}
      <div className="lg:col-span-1">
        <div className="sticky top-32 glass p-10 rounded-3xl space-y-8">
          <h3 className="text-2xl font-serif text-white border-b border-white/10 pb-6">Reservation Summary</h3>
          
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-accent/60 font-light">Room Rate</span>
              <span className="text-white font-medium">{formatCurrency(selectedRoom?.price || 0)} / Night</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-accent/60 font-light">Duration</span>
              <span className="text-white font-medium">{nights} Nights</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-accent/60 font-light">Guests</span>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-secondary text-accent/60"
                >
                  -
                </button>
                <span className="text-white w-4 text-center">{guests}</span>
                <button 
                  onClick={() => setGuests(Math.min(selectedRoom?.capacity || 4, guests + 1))}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-secondary text-accent/60"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <div className="flex justify-between items-center mb-10">
              <span className="text-xl font-serif text-white">Total Amount</span>
              <span className="text-3xl font-serif text-secondary">{formatCurrency(totalPrice)}</span>
            </div>

            <button
              onClick={handleBooking}
              disabled={isSubmitting || !range.from || !range.to}
              className="btn-luxury w-full py-4 flex items-center justify-center space-x-3 disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <CreditCard size={20} />}
              <span>{isSubmitting ? 'Processing...' : 'Confirm & Pay'}</span>
            </button>
            <p className="text-center text-accent/30 text-[10px] uppercase tracking-widest mt-6">
              Secure Payment via Razorpay Gateway
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
