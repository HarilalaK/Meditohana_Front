import React from 'react';
import { BuildingIcon } from './icons'; // Using a generic icon for placeholder

interface PlaceholderProps {
  title: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ title }) => {
  return (
    <div className="p-8 text-white flex flex-col items-center justify-center h-full text-center">
        <div className="bg-dark p-8 rounded-full mb-6">
            <BuildingIcon className="w-16 h-16 text-primary" />
        </div>
        <h2 className="text-4xl font-bold mb-2">{title}</h2>
        <p className="text-gray-400 text-lg">
            Le contenu de cette page est en cours de développement.
        </p>
        <p className="text-gray-500 mt-2">Revenez bientôt !</p>
    </div>
  );
};

export default Placeholder;