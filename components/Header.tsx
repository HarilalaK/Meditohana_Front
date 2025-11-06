
import React from 'react';
import { User, UserRole } from '../types';
import { SearchIcon, BellIcon, UserCircleIcon, ChevronDownIcon } from './icons';

interface HeaderProps {
  user: User;
  onRoleChange: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onRoleChange }) => {
  return (
    <header className="bg-dark text-secondary p-4 flex items-center justify-between shadow-md">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-primary">Méditohana</h1>
      </div>

      <div className="flex-1 max-w-xl mx-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Rechercher patients, consultations..."
            className="w-full bg-dark-secondary text-secondary placeholder-gray-400 border border-gray-600 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Role Switcher for Demo */}
        <div className="relative">
            <select 
                value={user.role} 
                onChange={(e) => onRoleChange(e.target.value as UserRole)}
                className="bg-dark-secondary border border-gray-600 rounded-md py-2 px-3 text-secondary focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
            >
                <option value={UserRole.Medecin}>Médecin</option>
                <option value={UserRole.Hopital}>Hôpital</option>
                <option value={UserRole.Admin}>Admin</option>
            </select>
        </div>
        
        <button className="text-gray-400 hover:text-white">
          <BellIcon className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-2">
          <UserCircleIcon className="w-8 h-8 text-primary" />
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;