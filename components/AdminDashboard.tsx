
import React from 'react';
import { Room, Booking, BookingStatus } from '../types';

interface AdminDashboardProps {
  rooms: Room[];
  bookings: Booking[];
  onUpdateStatus: (id: string, status: BookingStatus) => void;
  onDeleteRoom: (id: string) => void;
  onAddRoom: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ rooms, bookings, onUpdateStatus, onDeleteRoom, onAddRoom }) => {
  const totalRevenue = bookings
    .filter(b => b.status === BookingStatus.CONFIRMED)
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const stats = [
    { label: 'Total Rooms', value: rooms.length, icon: '🏨', color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Bookings', value: bookings.filter(b => b.status === BookingStatus.CONFIRMED).length, icon: '📅', color: 'bg-green-50 text-green-600' },
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: '💰', color: 'bg-amber-50 text-amber-600' },
    { label: 'Pending Requests', value: bookings.filter(b => b.status === BookingStatus.PENDING).length, icon: '⌛', color: 'bg-purple-50 text-purple-600' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-slate-800">Administrator Console</h1>
          <p className="text-slate-500 mt-1">Manage your luxury property and guest experiences.</p>
        </div>
        <button 
          onClick={onAddRoom}
          className="bg-amber-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-amber-700 transition-all shadow-lg shadow-amber-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add New Room
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center text-2xl mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-12">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Recent Bookings</h2>
          <button className="text-amber-600 font-medium text-sm hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-widest">
                <th className="px-6 py-4">Guest</th>
                <th className="px-6 py-4">Room</th>
                <th className="px-6 py-4">Dates</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">No bookings found in the system.</td>
                </tr>
              ) : (
                bookings.map((booking) => {
                  const room = rooms.find(r => r.id === booking.roomId);
                  return (
                    <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{booking.guestName}</p>
                        <p className="text-xs text-slate-400">ID: {booking.userId}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-slate-700 text-sm font-medium">{room?.name || 'Unknown Room'}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-800">${booking.totalPrice}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          booking.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-700' :
                          booking.status === BookingStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {booking.status === BookingStatus.PENDING && (
                            <button 
                              onClick={() => onUpdateStatus(booking.id, BookingStatus.CONFIRMED)}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Confirm"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </button>
                          )}
                          {booking.status !== BookingStatus.CANCELLED && (
                            <button 
                              onClick={() => onUpdateStatus(booking.id, BookingStatus.CANCELLED)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Cancel"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
