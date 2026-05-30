export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'snowy';

export interface WeatherInfo {
  temp: number;
  humidity: number;
  condition: WeatherCondition;
}

export type CityName = 'Cotonou' | 'Paris' | 'Tokyo' | 'Montreal';

export const weatherData: Record<CityName, WeatherInfo> = {
  Cotonou:  { temp: 31, humidity: 78,  condition: 'sunny'  },
  Paris:    { temp: 14, humidity: 62,  condition: 'cloudy' },
  Tokyo:    { temp: 22, humidity: 55,  condition: 'rainy'  },
  Montreal: { temp: -3, humidity: 80,  condition: 'snowy'  },
};

export const CITIES: CityName[] = ['Cotonou', 'Paris', 'Tokyo', 'Montreal'];
