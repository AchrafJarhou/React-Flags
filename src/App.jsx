import { useState, useEffect } from 'react';
import axios from 'axios';
import CountryCard from './CountryCard';
import './App.css';

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupérer les données de l'API au montage
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,subregion,population'
        );
        console.log('API Response:', response.data); // Log de la réponse pour le débog
        // age
        
        // Trier les pays par nom
        const sortedCountries = response.data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common)
        );
        
        setCountries(sortedCountries);

        // Extraire les régions uniques et les trier
        const uniqueRegions = [
          ...new Set(sortedCountries.map((country) => country.region)),
        ].sort();
        setRegions(uniqueRegions);
      } catch (err) {
        setError('Erreur lors du chargement des pays. Veuillez réessayer.');
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Filtrer les pays selon la région et le terme de recherche
  useEffect(() => {
    let result = countries;

    // Filtrer par région
    if (selectedRegion) {
      result = result.filter((country) => country.region === selectedRegion);
    }

    // Filtrer par recherche
    if (searchTerm) {
      result = result.filter((country) =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCountries(result);
  }, [selectedRegion, searchTerm, countries]);

  // Gérer le changement de région
  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
  };

  // Gérer le changement de recherche
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Réinitialiser les filtres
  const handleResetFilters = () => {
    setSelectedRegion('');
    setSearchTerm('');
  };

  if (loading) {
    return <div className="loading">Chargement des pays...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌍 Flags - Explorateur de Pays</h1>
        <p>Découvrez les pays du monde et leurs informations</p>
      </header>

      <div className="controls-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Rechercher un pays..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="filters-container">
          <div className="filter-group">
            <label htmlFor="region-select">Région:</label>
            <select
              id="region-select"
              value={selectedRegion}
              onChange={handleRegionChange}
              className="region-select"
            >
              <option value="">Tous les pays</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleResetFilters} className="reset-btn">
            Réinitialiser
          </button>
        </div>

        <div className="stats">
          <div className="stat-box">
            <span className="stat-label">Pays affichés:</span>
            <span className="stat-value">{filteredCountries.length}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Total:</span>
            <span className="stat-value">{countries.length}</span>
          </div>
          {selectedRegion && (
            <div className="stat-box highlight">
              <span className="stat-label">Région sélectionnée:</span>
              <span className="stat-value">{selectedRegion}</span>
            </div>
          )}
        </div>
      </div>

      <main className="countries-grid">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country) => (
            <CountryCard key={country.name.common} country={country} />
          ))
        ) : (
          <div className="no-results">
            <p>
              Aucun pays ne correspond à votre recherche.
              <br />
              <button onClick={handleResetFilters} className="reset-link">
                Réinitialiser les filtres
              </button>
            </p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Données fournies par{' '}
          <a href="https://restcountries.com/" target="_blank" rel="noopener noreferrer">
            REST Countries API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
