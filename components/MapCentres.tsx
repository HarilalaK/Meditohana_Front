
import React, { useState, useCallback } from 'react';
import { findNearbyMedicalCenters } from '../services/geminiService';
import { GroundingChunk } from '../types';
import { MapPinIcon, ExternalLinkIcon } from './icons';

const MapCentres: React.FC = () => {
  const [centers, setCenters] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleFindCenters = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const results = await findNearbyMedicalCenters(latitude, longitude);
          setCenters(results);
        } catch (apiError) {
          setError('Impossible de récupérer les centres médicaux. Veuillez réessayer.');
          console.error(apiError);
        } finally {
          setIsLoading(false);
        }
      },
      (geoError) => {
        setError('Impossible d\'accéder à votre position. Veuillez autoriser la géolocalisation dans votre navigateur.');
        setIsLoading(false);
        console.error(geoError);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);
  
  const Loader = () => (
      <div className="flex flex-col items-center justify-center text-center p-8 text-white">
        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg">Recherche des centres médicaux à proximité...</p>
        <p className="text-sm text-gray-400">Cela peut prendre quelques instants.</p>
    </div>
  );

  return (
    <div className="p-8 text-white">
      <div className="bg-dark rounded-xl p-6 shadow-lg mb-8">
        <h2 className="text-3xl font-bold mb-2">Centres Médicaux à Proximité</h2>
        <p className="text-gray-400 mb-6">
          Trouvez les hôpitaux et cliniques proches de votre position actuelle.
        </p>
        <button
          onClick={handleFindCenters}
          disabled={isLoading}
          className="bg-primary hover:bg-teal-600 disabled:bg-primary/50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition-colors duration-300"
        >
          <MapPinIcon className="w-5 h-5 mr-2" />
          {isLoading ? 'Recherche en cours...' : 'Trouver les centres proches'}
        </button>
      </div>

      {isLoading && <Loader />}

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg" role="alert">
          <strong className="font-bold">Erreur: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {!isLoading && !error && hasSearched && centers.length === 0 && (
          <div className="text-center py-12">
              <h3 className="text-xl font-semibold">Aucun centre trouvé</h3>
              <p className="text-gray-400 mt-2">Nous n'avons pas pu trouver de centres médicaux à proximité. Veuillez réessayer.</p>
          </div>
      )}
      
      {!isLoading && centers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {centers.map((centerChunk, index) => (
                  <div key={index} className="bg-dark rounded-xl p-6 shadow-lg flex flex-col justify-between hover:ring-2 hover:ring-primary transition-all duration-300">
                      <div>
                        <h3 className="text-xl font-semibold text-accent mb-2">{centerChunk.maps.title}</h3>
                      </div>
                      <a 
                        href={centerChunk.maps.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center text-primary hover:underline font-semibold"
                      >
                          Voir sur la carte
                          <ExternalLinkIcon className="ml-2 w-4 h-4" />
                      </a>
                  </div>
              ))}
          </div>
      )}
    </div>
  );
};

export default MapCentres;
