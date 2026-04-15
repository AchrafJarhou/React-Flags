import './CountryCard.css';

export default function CountryCard({ country }) {
  const capitalDisplay = country.capital ? country.capital[0] : 'N/A';
  const populationFormatted = country.population
    ? new Intl.NumberFormat('en-US').format(country.population)
    : 'N/A';

  return (
    <div className="country-card">
      <div className="card-flag">
        <img src={country.flags.png} alt={`${country.name.common} flag`} />
      </div>
      <div className="card-content">
        <h3>{country.name.common}</h3>
        <div className="card-info">
          <p>
            <strong>Capital:</strong> {capitalDisplay}
          </p>
          <p>
            <strong>Region:</strong> {country.region}
          </p>
          <p>
            <strong>Population:</strong> {populationFormatted}
          </p>
          {country.subregion && (
            <p>
              <strong>Subregion:</strong> {country.subregion}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
