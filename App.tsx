
import React, { useState, useEffect, useMemo } from 'react';
import { Room, Booking, User, UserRole, BookingStatus, RoomType } from './types';
import { INITIAL_ROOMS, MOCK_USERS } from './constants';
import Navbar from './components/Navbar';
import RoomCard from './components/RoomCard';
import BookingModal from './components/BookingModal';
import AdminDashboard from './components/AdminDashboard';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0]);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [view, setView] = useState<'home' | 'bookings' | 'admin'>('home');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<RoomType | 'All'>('All');

  // Load from localStorage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem('gh_bookings');
    if (savedBookings) setBookings(JSON.parse(savedBookings));
    
    const savedRooms = localStorage.getItem('gh_rooms');
    if (savedRooms) setRooms(JSON.parse(savedRooms));
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('gh_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('gh_rooms', JSON.stringify(rooms));
  }, [rooms]);

  const handleSwitchRole = (role: UserRole) => {
    const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setCurrentUser(user);
    setView(role === UserRole.ADMIN ? 'admin' : 'home');
  };

  const handleBookingConfirm = (bookingData: Partial<Booking>) => {
    const newBooking: Booking = {
      ...bookingData as any,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: currentUser?.role === UserRole.ADMIN ? BookingStatus.CONFIRMED : BookingStatus.PENDING
    };
    
    setBookings(prev => [...prev, newBooking]);
    setSelectedRoom(null);
    alert('Booking request submitted! View status in "My Bookings".');
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const handleDeleteRoom = (id: string) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      setRooms(prev => prev.filter(r => r.id !== id));
    }
  };

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            room.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'All' || room.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [rooms, searchQuery, filterType]);

  const renderHome = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Luxury Stays, Timeless Views</h1>
        <p className="text-slate-500 text-lg max-w-2xl">Experience unrivaled comfort and sophisticated luxury at Golden Vista. Your journey to relaxation begins here.</p>
        
        <div className="mt-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search by name, location or keyword..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {['All', RoomType.SINGLE, RoomType.DOUBLE, RoomType.DELUXE, RoomType.SUITE].map(type => (
              <button 
                key={type}
                onClick={() => setFilterType(type as any)}
                className={`px-6 py-4 rounded-2xl whitespace-nowrap font-medium transition-all ${
                  filterType === type 
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-100' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-amber-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRooms.length > 0 ? (
          filteredRooms.map(room => (
            <RoomCard 
              key={room.id} 
              room={room} 
              onBook={setSelectedRoom}
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 text-2xl">🔍</div>
            <h3 className="text-xl font-bold text-slate-800">No rooms match your search</h3>
            <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderMyBookings = () => {
    const userBookings = bookings.filter(b => b.userId === currentUser?.id);
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-8">My Reservations</h1>
        <div className="space-y-6">
          {userBookings.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-100 shadow-sm">
              <p className="text-slate-400 mb-4 italic">You don't have any bookings yet.</p>
              <button onClick={() => setView('home')} className="bg-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-700">Explore Rooms</button>
            </div>
          ) : (
            userBookings.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(booking => {
              const room = rooms.find(r => r.id === booking.roomId);
              return (
                <div key={booking.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                  <img src={room?.images[0]} alt={room?.name} className="w-full md:w-32 h-32 object-cover rounded-2xl" />
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-between items-start flex-col md:flex-row gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">{room?.name || 'Grand Suite'}</h3>
                        <p className="text-slate-500 text-sm">
                          {new Date(booking.checkIn).toLocaleDateString()} — {new Date(booking.checkOut).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider self-center md:self-start ${
                        booking.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-700' :
                        booking.status === BookingStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="mt-4 flex justify-between items-center border-t border-slate-50 pt-4">
                      <p className="text-slate-400 text-xs">Booked on {new Date(booking.createdAt).toLocaleDateString()}</p>
                      <p className="text-slate-900 font-bold">${booking.totalPrice}</p>
                    </div>
                  </div>
                  {booking.status !== BookingStatus.CANCELLED && (
                    <button 
                      onClick={() => handleUpdateBookingStatus(booking.id, BookingStatus.CANCELLED)}
                      className="text-red-500 text-sm font-semibold hover:bg-red-50 px-4 py-2 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  const handleAddRoomDemo = () => {
    const newRoom: Room = {
      id: `rm-${Date.now()}`,
      name: `Luxury Suite ${rooms.length + 1}`,
      images: [`https://picsum.photos/800/600?random=${rooms.length + 5}`],
      pricePerNight: Math.floor(Math.random() * 500) + 200,
      type: RoomType.DELUXE,
      maxGuests: 3,
      description: 'Newly added high-end room with all modern facilities.',
      amenities: ['WiFi', 'Air Conditioning', 'Flat TV', 'Room Service']
    };
    setRooms(prev => [...prev, newRoom]);
  };

  return (
    <div className="min-h-screen pb-20">
      <Navbar 
        user={currentUser} 
        onLogout={() => setCurrentUser(null)} 
        onSwitchRole={handleSwitchRole}
        onNavigate={setView}
        currentView={view}
      />
      
      {!currentUser ? (
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center p-8 bg-white rounded-3xl shadow-xl max-w-sm w-full border border-slate-100">
            <h2 className="text-2xl font-serif font-bold mb-6">Welcome Back</h2>
            <p className="text-slate-500 mb-8">Please select a demo profile to continue.</p>
            <div className="space-y-3">
              <button onClick={() => handleSwitchRole(UserRole.USER)} className="w-full py-4 bg-amber-600 text-white rounded-2xl font-bold hover:bg-amber-700 transition-all">User Demo</button>
              <button onClick={() => handleSwitchRole(UserRole.ADMIN)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">Admin Demo</button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {view === 'home' && renderHome()}
          {view === 'bookings' && renderMyBookings()}
          {view === 'admin' && (
            <AdminDashboard 
              rooms={rooms} 
              bookings={bookings} 
              onUpdateStatus={handleUpdateBookingStatus}
              onDeleteRoom={handleDeleteRoom}
              onAddRoom={handleAddRoomDemo}
            />
          )}
        </>
      )}

      {selectedRoom && currentUser && (
        <BookingModal 
          room={selectedRoom} 
          onClose={() => setSelectedRoom(null)} 
          onConfirm={handleBookingConfirm}
          currentUser={currentUser}
          existingBookings={bookings}
        />
      )}

      <AIChat rooms={rooms} />

      {/* Footer Info */}
      <footer className="mt-20 py-10 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-xs">© 2026 Golden Vista Luxury Hotels & Resorts. All Rights Reserved. By: Imran Ali & Akash Hussain</p>
      </footer>
    </div>
  );
};

export default App;
