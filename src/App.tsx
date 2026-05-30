import React from 'react';
import { useWeather, CITIES, CityName } from './hooks/useWeather';
import { WeatherIcon } from './components/WeatherIcon';
import {
  getConditionLabel,
  getConditionGradient,
  getConditionAccent,
  getConditionGlow,
  getTempColor,
  formatTime,
  getCityFlag,
} from './utils/weatherUtils';
import './App.css';

export default function App(): React.ReactElement {
  const { selectedCity, currentWeather, isLoading, lastUpdated, setCity, refresh } = useWeather();

  const accent = getConditionAccent(currentWeather.condition);
  const glow   = getConditionGlow(currentWeather.condition);
  const bg     = getConditionGradient(currentWeather.condition);
  const tempColor = getTempColor(currentWeather.temp);

  return (
    <div className="app-shell" style={{ background: bg }}>
      {/* Ambient orbs */}
      <div className="ambient-orb orb-1" style={{ background: glow }} />
      <div className="ambient-orb orb-2" style={{ background: glow }} />

      <main className="dashboard">
        {/* Header */}
        <header className="dash-header">
          <div className="brand">
            <span className="brand-icon">🌐</span>
            <h1 className="brand-title">WeatherDash</h1>
          </div>
          <p className="brand-subtitle">Tableau de bord météo en temps réel</p>
        </header>

        {/* Card */}
        <section
          className={`weather-card ${isLoading ? 'loading' : ''}`}
          style={{ '--accent': accent, '--glow': glow } as React.CSSProperties}
          aria-live="polite"
          aria-label={`Météo pour ${selectedCity}`}
        >
          {/* Loading overlay */}
          {isLoading && (
            <div className="loading-overlay" aria-label="Chargement en cours">
              <div className="spinner" style={{ borderTopColor: accent }} />
              <span className="loading-text">Actualisation...</span>
            </div>
          )}

          {/* City selector */}
          <div className="selector-row">
            <label htmlFor="city-select" className="selector-label">Sélectionner une ville</label>
            <div className="select-wrapper" style={{ '--accent': accent } as React.CSSProperties}>
              <select
                id="city-select"
                className="city-select"
                value={selectedCity}
                onChange={(e) => setCity(e.target.value as CityName)}
                disabled={isLoading}
                aria-label="Choisir une ville"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {getCityFlag(city)} {city}
                  </option>
                ))}
              </select>
              <span className="select-arrow">▾</span>
            </div>
          </div>

          {/* City name display */}
          <div className="city-display">
            <span className="city-flag" role="img" aria-label={`Drapeau de ${selectedCity}`}>
              {getCityFlag(selectedCity)}
            </span>
            <h2 className="city-name" style={{ color: accent }}>{selectedCity}</h2>
          </div>

          {/* Weather icon */}
          <div className="icon-container" style={{ filter: `drop-shadow(0 0 20px ${glow})` }}>
            <WeatherIcon condition={currentWeather.condition} size={120} animated={!isLoading} />
          </div>

          {/* Condition badge */}
          <div className="condition-badge" style={{ borderColor: accent, color: accent, background: glow }}>
            {getConditionLabel(currentWeather.condition)}
          </div>

          {/* Stats grid */}
          <div className="stats-grid">
            {/* Temperature */}
            <div className="stat-card" style={{ '--card-glow': glow } as React.CSSProperties}>
              <div className="stat-icon">🌡️</div>
              <div className="stat-value" style={{ color: tempColor }}>
                {currentWeather.temp > 0 ? `+${currentWeather.temp}` : currentWeather.temp}
                <span className="stat-unit">°C</span>
              </div>
              <div className="stat-label">Température</div>
              <div className="stat-bar-container">
                <div
                  className="stat-bar"
                  style={{
                    width: `${Math.min(100, Math.max(0, ((currentWeather.temp + 20) / 60) * 100))}%`,
                    background: `linear-gradient(90deg, #60A5FA, ${tempColor})`,
                  }}
                />
              </div>
            </div>

            {/* Humidity */}
            <div className="stat-card" style={{ '--card-glow': glow } as React.CSSProperties}>
              <div className="stat-icon">💧</div>
              <div className="stat-value" style={{ color: accent }}>
                {currentWeather.humidity}
                <span className="stat-unit">%</span>
              </div>
              <div className="stat-label">Humidité</div>
              <div className="stat-bar-container">
                <div
                  className="stat-bar"
                  style={{
                    width: `${currentWeather.humidity}%`,
                    background: `linear-gradient(90deg, #3B82F6, ${accent})`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="card-footer">
            <span className="last-updated">
              ⏱ Dernière mise à jour : {formatTime(lastUpdated)}
            </span>
            <button
              id="refresh-btn"
              className="refresh-btn"
              onClick={refresh}
              disabled={isLoading}
              style={{ '--accent': accent, '--glow': glow } as React.CSSProperties}
              aria-label="Actualiser les données météo"
            >
              <span className={`refresh-icon ${isLoading ? 'spinning' : ''}`}>↻</span>
              <span>{isLoading ? 'Chargement...' : 'Actualiser'}</span>
            </button>
          </div>
        </section>

        {/* City quick-switch pills */}
        <nav className="city-pills" aria-label="Accès rapide aux villes">
          {CITIES.map((city) => (
            <button
              key={city}
              className={`city-pill ${city === selectedCity ? 'active' : ''}`}
              style={
                city === selectedCity
                  ? { borderColor: accent, color: accent, background: glow } as React.CSSProperties
                  : undefined
              }
              onClick={() => setCity(city)}
              disabled={isLoading}
              aria-pressed={city === selectedCity}
              aria-label={`Voir la météo de ${city}`}
            >
              {getCityFlag(city)} {city}
            </button>
          ))}
        </nav>

        <footer className="app-footer">
          <p>Données simulées à des fins de démonstration</p>
        </footer>
      </main>
    </div>
  );
}
