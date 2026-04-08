import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Users, Maximize, Wifi, Coffee } from 'lucide-react';
import { Room } from '../types';
import { formatCurrency } from '../lib/utils';

interface RoomCardProps {
  room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-primary overflow-hidden border border-white/5 hover:border-secondary/30 transition-all duration-700 hover:-translate-y-2"
    >
      {/* Image Section */}
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60"></div>
        <div className="absolute top-6 right-6 bg-secondary text-primary px-6 py-2 text-sm font-bold tracking-[0.2em] uppercase shadow-2xl">
          {formatCurrency(room.price)}
        </div>
        <div className="absolute bottom-6 left-6">
          <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold mb-2 block opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            Limited Availability
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-10 relative">
        <div className="absolute top-0 left-10 w-12 h-px bg-secondary/30 -translate-y-px"></div>
        
        <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold mb-3 block">
          {room.category}
        </span>
        <h3 className="text-3xl font-serif text-white mb-4 group-hover:text-secondary transition-colors duration-500">
          {room.name}
        </h3>
        <p className="text-accent/50 font-light text-sm mb-10 line-clamp-2 leading-relaxed tracking-wide">
          {room.description}
        </p>

        {/* Amenities Icons */}
        <div className="flex items-center space-x-8 mb-10 text-accent/30">
          <div className="flex flex-col items-center space-y-2 group/icon">
            <Users size={18} className="group-hover/icon:text-secondary transition-colors" />
            <span className="text-[10px] uppercase tracking-widest">{room.capacity} Guests</span>
          </div>
          <div className="flex flex-col items-center space-y-2 group/icon">
            <Maximize size={18} className="group-hover/icon:text-secondary transition-colors" />
            <span className="text-[10px] uppercase tracking-widest">45m²</span>
          </div>
          <div className="flex flex-col items-center space-y-2 group/icon">
            <Wifi size={18} className="group-hover/icon:text-secondary transition-colors" />
            <span className="text-[10px] uppercase tracking-widest">WiFi</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-8 border-t border-white/5">
          <Link to={`/rooms/${room.id}`} className="relative overflow-hidden group/link">
            <span className="text-secondary text-[10px] uppercase tracking-[0.3em] font-bold">Details</span>
            <div className="absolute bottom-0 left-0 w-full h-px bg-secondary scale-x-0 group-hover/link:scale-x-100 transition-transform duration-500 origin-left"></div>
          </Link>
          <Link to="/booking" className="btn-luxury py-3 px-8 text-[10px]">
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;
