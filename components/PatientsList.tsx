import React, { useState, useMemo } from 'react';
import { MOCK_PATIENTS } from '../constants';
import { Patient } from '../types';
import { SearchIcon, UserCircleIcon } from './icons';

const PatientsList: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPatients = useMemo(() => {
        if (!searchTerm) {
            return MOCK_PATIENTS;
        }
        return MOCK_PATIENTS.filter(patient =>
            patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.mainCondition.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div className="p-8 text-white">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-bold">Mes Patients</h2>
                    <p className="text-gray-400">Liste de tous les patients que vous suivez.</p>
                </div>
                <button className="bg-primary hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg">
                    + Nouveau Patient
                </button>
            </div>

            {/* Search and Filters */}
            <div className="mb-6 bg-dark p-4 rounded-xl shadow-lg">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Rechercher par nom ou pathologie..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-dark-secondary text-secondary placeholder-gray-400 border border-gray-600 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
            </div>

            {/* Patients Table */}
            <div className="bg-dark rounded-xl shadow-lg overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-dark-secondary">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Nom du Patient</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Âge</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Pathologie Principale</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Dernière Visite</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {filteredPatients.map((patient) => (
                            <tr key={patient.id} className="hover:bg-dark-secondary transition-colors duration-200">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-10 w-10">
                                            <img className="h-10 w-10 rounded-full" src={patient.avatarUrl} alt={patient.name} />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-white">{patient.name}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{patient.age} ans</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary/20 text-primary">
                                        {patient.mainCondition}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{patient.lastVisit}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <a href="#" className="text-accent hover:text-yellow-400">Voir le dossier</a>
                                </td>
                            </tr>
                        ))}
                         {filteredPatients.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center py-12">
                                    <p className="text-gray-400">Aucun patient ne correspond à votre recherche.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PatientsList;