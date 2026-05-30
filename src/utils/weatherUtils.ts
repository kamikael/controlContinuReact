import { WeatherCondition } from '../data/weatherData';

export function getConditionLabel(condition: WeatherCondition): string {
  const labels: Record<WeatherCondition, string> = {
    sunny:  '☀️ Ensoleillé',
    cloudy: '☁️ Nuageux',
    rainy:  '🌧️ Pluvieux',
    snowy:  '❄️ Neigeux',
  };
  return labels[condition];
}

export function getConditionGradient(condition: WeatherCondition): string {
  const gradients: Record<WeatherCondition, string> = {
    sunny:  'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #1b3a5c 100%)',
    cloudy: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    rainy:  'linear-gradient(135deg, #0d1b2a 0%, #1b2838 40%, #1a3a4a 100%)',
    snowy:  'linear-gradient(135deg, #0a0e1a 0%, #0d1f3c 40%, #0f2d5c 100%)',
  };
  return gradients[condition];
}

export function getConditionAccent(condition: WeatherCondition): string {
  const accents: Record<WeatherCondition, string> = {
    sunny:  '#FBBF24',
    cloudy: '#94A3B8',
    rainy:  '#60A5FA',
    snowy:  '#BAE6FD',
  };
  return accents[condition];
}

export function getConditionGlow(condition: WeatherCondition): string {
  const glows: Record<WeatherCondition, string> = {
    sunny:  'rgba(251,191,36,0.3)',
    cloudy: 'rgba(148,163,184,0.2)',
    rainy:  'rgba(96,165,250,0.3)',
    snowy:  'rgba(186,230,253,0.25)',
  };
  return glows[condition];
}

export function getTempColor(temp: number): string {
  if (temp <= 0)  return '#BAE6FD';
  if (temp <= 10) return '#93C5FD';
  if (temp <= 20) return '#6EE7B7';
  if (temp <= 28) return '#FDE68A';
  return '#FCA5A5';
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function getCityFlag(city: string): string {
  const flags: Record<string, string> = {
    Cotonou:  '🇧🇯',
    Paris:    '🇫🇷',
    Tokyo:    '🇯🇵',
    Montreal: '🇨🇦',
  };
  return flags[city] ?? '🌍';
}
