
import React from 'react';
import { UserRole } from '../types';
import { SIDEBAR_LINKS } from '../constants';

interface SidebarProps {
  userRole: UserRole;
  activePage: string;
  setActivePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ userRole, activePage, setActivePage }) => {
  const links = SIDEBAR_LINKS[userRole];

  return (
    <aside className="w-64 bg-dark text-secondary p-4 flex flex-col">
      <nav className="mt-8 flex-1">
        <ul>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = activePage === link.name;
            return (
              <li key={link.name} className="mb-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage(link.name);
                  }}
                  className={`flex items-center py-3 px-4 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-lg'
                      : 'text-gray-300 hover:bg-dark-secondary hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{link.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto">
          <p className="text-xs text-center text-gray-500">&copy; 2024 Méditohana</p>
      </div>
    </aside>
  );
};

export default Sidebar;
