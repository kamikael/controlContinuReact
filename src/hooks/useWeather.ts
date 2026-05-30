import { useState, useCallback } from 'react';
import { CityName, WeatherInfo, weatherData, CITIES } from '../data/weatherData';

interface UseWeatherReturn {
  selectedCity: CityName;
  currentWeather: WeatherInfo;
  isLoading: boolean;
  lastUpdated: Date;
  setCity: (city: CityName) => void;
  refresh: () => void;
}

export function useWeather(initialCity: CityName = 'Cotonou'): UseWeatherReturn {
  const [selectedCity, setSelectedCity] = useState<CityName>(initialCity);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const setCity = useCallback((city: CityName) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedCity(city);
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 900);
  }, []);

  const refresh = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 1200);
  }, []);

  return {
    selectedCity,
    currentWeather: weatherData[selectedCity],
    isLoading,
    lastUpdated,
    setCity,
    refresh,
  };
}

export { CITIES };
export type { CityName };
