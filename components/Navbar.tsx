
import React from 'react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onSwitchRole: (role: UserRole) => void;
  onNavigate: (view: 'home' | 'bookings' | 'admin') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onSwitchRole, onNavigate, currentView }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-amber-600 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-slate-800">Golden Vista</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`${currentView === 'home' ? 'text-amber-600 font-semibold' : 'text-slate-600'} hover:text-amber-600 transition-colors`}
            >
              Rooms
            </button>
            {user?.role === UserRole.USER && (
              <button 
                onClick={() => onNavigate('bookings')}
                className={`${currentView === 'bookings' ? 'text-amber-600 font-semibold' : 'text-slate-600'} hover:text-amber-600 transition-colors`}
              >
                My Bookings
              </button>
            )}
            {user?.role === UserRole.ADMIN && (
              <button 
                onClick={() => onNavigate('admin')}
                className={`${currentView === 'admin' ? 'text-amber-600 font-semibold' : 'text-slate-600'} hover:text-amber-600 transition-colors`}
              >
                Admin Dashboard
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <select 
              className="text-xs bg-slate-100 border-none rounded p-1"
              value={user?.role || ''}
              onChange={(e) => onSwitchRole(e.target.value as UserRole)}
            >
              <option value={UserRole.USER}>User Demo</option>
              <option value={UserRole.ADMIN}>Admin Demo</option>
            </select>
            
            <div className="flex items-center gap-3 ml-4 border-l pl-4 border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500">{user?.role}</p>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                title="Sign Out"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
