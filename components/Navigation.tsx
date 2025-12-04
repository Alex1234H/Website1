import React from 'react';
import { ViewState, User, UserRole } from '../types';

interface NavigationProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  currentUser: User | null;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate, currentUser, onLogout }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('HOME')}>
            <span className="text-2xl font-bold text-primary">SystemFlow</span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('HOME')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${currentView === 'HOME' ? 'text-primary bg-primary/10' : 'text-gray-600 hover:text-primary'}`}
            >
              Startseite
            </button>
            <button 
              onClick={() => onNavigate('BOOKING')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${currentView === 'BOOKING' ? 'text-primary bg-primary/10' : 'text-gray-600 hover:text-primary'}`}
            >
              Termine buchen
            </button>
            
            {currentUser?.role === UserRole.ADMIN && (
              <button 
                onClick={() => onNavigate('ADMIN')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${currentView === 'ADMIN' ? 'text-primary bg-primary/10' : 'text-gray-600 hover:text-primary'}`}
              >
                Admin Dashboard
              </button>
            )}

            {currentUser ? (
              <div className="flex items-center gap-2 border-l pl-4 ml-2">
                <span className="text-xs text-gray-500 hidden sm:inline">Admin: {currentUser.name}</span>
                <button 
                  onClick={onLogout}
                  className="text-sm text-red-500 hover:text-red-700 font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => onNavigate('LOGIN')}
                className="text-gray-400 hover:text-gray-600 px-3 py-2 text-xs font-medium transition-colors"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;