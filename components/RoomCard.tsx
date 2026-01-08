
import React from 'react';
import { Room } from '../types';

interface RoomCardProps {
  room: Room;
  onBook: (room: Room) => void;
  isAdmin?: boolean;
  onEdit?: (room: Room) => void;
  onDelete?: (id: string) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook, isAdmin, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={room.images[0]} 
          alt={room.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-amber-700 uppercase tracking-widest shadow-sm">
          {room.type}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800">{room.name}</h3>
          <p className="text-amber-600 font-bold text-lg">
            ${room.pricePerNight}<span className="text-xs text-slate-400 font-normal">/night</span>
          </p>
        </div>
        
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{room.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {room.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="bg-slate-50 text-slate-500 text-[10px] px-2 py-1 rounded-md border border-slate-100">
              {amenity}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="text-slate-400 text-[10px] self-center">+{room.amenities.length - 3} more</span>
          )}
        </div>

        {isAdmin ? (
          <div className="flex gap-2">
            <button 
              onClick={() => onEdit?.(room)}
              className="flex-1 bg-slate-800 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-slate-900 transition-colors"
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete?.(room.id)}
              className="px-4 py-2.5 bg-red-50 text-red-600 rounded-xl font-medium text-sm hover:bg-red-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ) : (
          <button 
            onClick={() => onBook(room)}
            className="w-full bg-amber-600 text-white py-3 rounded-xl font-semibold hover:bg-amber-700 transition-all shadow-md hover:shadow-amber-200"
          >
            Book Now
          </button>
        )}
      </div>
    </div>
  );
};

export default RoomCard;
