
import React, { useState, useEffect } from 'react';
import { Room, Booking, BookingStatus, User } from '../types';

interface BookingModalProps {
  room: Room;
  onClose: () => void;
  onConfirm: (booking: Partial<Booking>) => void;
  currentUser: User;
  existingBookings: Booking[];
}

const BookingModal: React.FC<BookingModalProps> = ({ room, onClose, onConfirm, currentUser, existingBookings }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState('');

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const nights = calculateNights();
  const totalPrice = nights * room.pricePerNight;

  const isAvailable = () => {
    if (!checkIn || !checkOut) return true;
    const requestedStart = new Date(checkIn);
    const requestedEnd = new Date(checkOut);

    return !existingBookings.some(b => {
      if (b.roomId !== room.id || b.status === BookingStatus.CANCELLED) return false;
      const bStart = new Date(b.checkIn);
      const bEnd = new Date(b.checkOut);
      return (requestedStart < bEnd && requestedEnd > bStart);
    });
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      setError('Please select dates');
      return;
    }
    if (new Date(checkIn) >= new Date(checkOut)) {
      setError('Check-out must be after check-in');
      return;
    }
    if (!isAvailable()) {
      setError('Room is already booked for these dates');
      return;
    }

    onConfirm({
      roomId: room.id,
      userId: currentUser.id,
      checkIn,
      checkOut,
      totalPrice,
      guestName: currentUser.name,
      guestCount: guests,
      status: BookingStatus.PENDING
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h2 className="text-2xl font-serif font-bold text-slate-800">Complete Your Stay</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8">
          <div className="flex gap-6 mb-8 items-center bg-amber-50 p-4 rounded-2xl border border-amber-100">
            <img src={room.images[0]} alt={room.name} className="w-24 h-24 rounded-xl object-cover" />
            <div>
              <p className="text-xs uppercase tracking-widest text-amber-600 font-bold">{room.type}</p>
              <h3 className="text-lg font-bold text-slate-800">{room.name}</h3>
              <p className="text-slate-500 font-medium">${room.pricePerNight}/night</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Check-in</label>
              <input 
                type="date" 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                value={checkIn}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => {setCheckIn(e.target.value); setError('');}}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Check-out</label>
              <input 
                type="date" 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                value={checkOut}
                min={checkIn || new Date().toISOString().split('T')[0]}
                onChange={(e) => {setCheckOut(e.target.value); setError('');}}
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Guests</label>
            <select 
              className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            >
              {[...Array(room.maxGuests)].map((_, i) => (
                <option key={i+1} value={i+1}>{i+1} {i === 0 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-xl flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <div className="border-t border-slate-100 pt-6 space-y-3">
            <div className="flex justify-between text-slate-600">
              <span>{room.pricePerNight} x {nights} nights</span>
              <span>${totalPrice}</span>
            </div>
            <div className="flex justify-between font-bold text-xl text-slate-800 border-t border-slate-100 pt-3">
              <span>Total Price</span>
              <span className="text-amber-600">${totalPrice}</span>
            </div>
          </div>

          <button 
            disabled={!nights || !isAvailable()}
            onClick={handleBooking}
            className="w-full mt-8 bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-200"
          >
            Confirm Reservation
          </button>
          <p className="text-center text-xs text-slate-400 mt-4 italic">No payment charged until check-in</p>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
