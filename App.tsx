import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MapCentres from './components/MapCentres';
import PatientsList from './components/PatientsList';
import Placeholder from './components/Placeholder';
import { User, UserRole } from './types';
import { USERS } from './constants';

const App: React.FC = () => {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(UserRole.Medecin);
  const [user, setUser] = useState<User>(USERS[UserRole.Medecin]);
  const [activePage, setActivePage] = useState<string>('Tableau de bord');

  const handleRoleChange = (role: UserRole) => {
    setCurrentUserRole(role);
    setUser(USERS[role]);
    const defaultPage = role === UserRole.Medecin ? 'Tableau de bord' : 'Dashboard Hôpital';
    setActivePage(defaultPage);
  };

  const renderContent = () => {
    switch (activePage) {
      // Common
      case 'Tableau de bord':
      case 'Dashboard Hôpital':
      case 'Dashboard National':
        return <Dashboard user={user} />;
      
      // Medecin specific
      case 'Mes patients':
        return <PatientsList />;
      case 'Consultations':
      case 'Ordonnances':
      case 'Analyses':
      case 'Rendez-vous':
      case 'Statistiques':
      case 'Carte patients':
      case 'Messages':
      case 'Paramètres':
        return <Placeholder title={activePage} />;

      // Hôpital & Admin specific
      case 'Localisation':
      case 'Carte Nationale':
        return <MapCentres />;
        
      default:
        return <Placeholder title={activePage} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-dark-secondary font-sans">
      <Header user={user} onRoleChange={handleRoleChange} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          userRole={currentUserRole} 
          activePage={activePage}
          setActivePage={setActivePage}
        />
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;