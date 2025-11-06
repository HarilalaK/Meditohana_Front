
import React from 'react';
import { User } from '../types';
import { HeartPulseIcon, UsersIcon, BarChartIcon } from './icons';

interface DashboardProps {
  user: User;
}

const DashboardCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-dark rounded-xl p-6 flex items-center space-x-4 shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
        <div className="bg-primary/20 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-4">
        Bienvenue, {user.name} !
      </h2>
      <p className="text-gray-400 mb-8">
        Voici un aperçu de votre activité sur la plateforme Méditohana.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard title="Nouvelles Consultations" value="12" icon={<HeartPulseIcon className="w-8 h-8 text-primary" />} />
        <DashboardCard title="Patients Actifs" value="256" icon={<UsersIcon className="w-8 h-8 text-primary" />} />
        <DashboardCard title="Rapports Générés" value="34" icon={<BarChartIcon className="w-8 h-8 text-primary" />} />
      </div>

      <div className="mt-10 bg-dark rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-white mb-4">Activité Récente</h3>
        <p className="text-gray-400">Le journal d'activité apparaîtra ici.</p>
      </div>
    </div>
  );
};

export default Dashboard;
