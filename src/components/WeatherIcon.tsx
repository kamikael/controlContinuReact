import { WeatherCondition } from '../data/weatherData';

interface IconProps {
  condition: WeatherCondition;
  size?: number;
  animated?: boolean;
}

export function WeatherIcon({ condition, size = 80, animated = true }: IconProps) {
  const containerStyle: React.CSSProperties = {
    width: size,
    height: size,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  };

  if (condition === 'sunny') {
    return (
      <div style={containerStyle}>
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <style>{`
            @keyframes rotate-sun { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            @keyframes pulse-glow { 0%, 100% { opacity: 0.6; transform: scale(1); } 50% { opacity: 1; transform: scale(1.05); } }
            .sun-rays { transform-origin: 50px 50px; animation: ${animated ? 'rotate-sun 10s linear infinite' : 'none'}; }
            .sun-core { animation: ${animated ? 'pulse-glow 3s ease-in-out infinite' : 'none'}; }
          `}</style>
          <g className="sun-rays">
            {[0,45,90,135,180,225,270,315].map((angle, i) => (
              <line key={i} x1="50" y1="14" x2="50" y2="6"
                stroke="#FBBF24" strokeWidth="3" strokeLinecap="round"
                transform={`rotate(${angle} 50 50)`} />
            ))}
          </g>
          <circle className="sun-core" cx="50" cy="50" r="20" fill="#FDE68A" />
          <circle cx="50" cy="50" r="16" fill="#FBBF24" />
          <circle cx="50" cy="50" r="12" fill="#F59E0B" />
        </svg>
      </div>
    );
  }

  if (condition === 'cloudy') {
    return (
      <div style={containerStyle}>
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <style>{`
            @keyframes float-cloud { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(4px); } }
            .cloud-main { animation: ${animated ? 'float-cloud 4s ease-in-out infinite' : 'none'}; }
          `}</style>
          <circle cx="32" cy="60" r="14" fill="#CBD5E1" />
          <circle cx="50" cy="54" r="18" fill="#CBD5E1" />
          <circle cx="66" cy="60" r="12" fill="#CBD5E1" />
          <rect x="18" y="60" width="60" height="16" rx="8" fill="#CBD5E1" />
          <g className="cloud-main">
            <circle cx="38" cy="50" r="14" fill="#E2E8F0" />
            <circle cx="55" cy="44" r="18" fill="#E2E8F0" />
            <circle cx="70" cy="50" r="12" fill="#E2E8F0" />
            <rect x="24" y="50" width="58" height="16" rx="8" fill="#E2E8F0" />
          </g>
        </svg>
      </div>
    );
  }

  if (condition === 'rainy') {
    return (
      <div style={containerStyle}>
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <style>{`
            @keyframes rain-drop { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(20px); } }
            .drop1 { animation: ${animated ? 'rain-drop 1.2s ease-in infinite' : 'none'}; }
            .drop2 { animation: ${animated ? 'rain-drop 1.2s ease-in 0.2s infinite' : 'none'}; }
            .drop3 { animation: ${animated ? 'rain-drop 1.2s ease-in 0.4s infinite' : 'none'}; }
            .drop4 { animation: ${animated ? 'rain-drop 1.2s ease-in 0.6s infinite' : 'none'}; }
            .drop5 { animation: ${animated ? 'rain-drop 1.2s ease-in 0.8s infinite' : 'none'}; }
          `}</style>
          <circle cx="35" cy="42" r="13" fill="#94A3B8" />
          <circle cx="52" cy="36" r="17" fill="#94A3B8" />
          <circle cx="67" cy="42" r="11" fill="#94A3B8" />
          <rect x="22" y="42" width="56" height="14" rx="7" fill="#94A3B8" />
          <g className="drop1"><line x1="30" y1="62" x2="27" y2="72" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" /></g>
          <g className="drop2"><line x1="43" y1="62" x2="40" y2="72" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" /></g>
          <g className="drop3"><line x1="56" y1="62" x2="53" y2="72" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" /></g>
          <g className="drop4"><line x1="69" y1="62" x2="66" y2="72" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" /></g>
          <g className="drop5"><line x1="37" y1="68" x2="34" y2="78" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" /></g>
        </svg>
      </div>
    );
  }

  // snowy
  return (
    <div style={containerStyle}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`
          @keyframes snow-fall { 0% { opacity: 1; transform: translateY(0) rotate(0deg); } 100% { opacity: 0; transform: translateY(18px) rotate(180deg); } }
          .flake1 { animation: ${animated ? 'snow-fall 1.8s ease-in infinite' : 'none'}; }
          .flake2 { animation: ${animated ? 'snow-fall 1.8s ease-in 0.3s infinite' : 'none'}; }
          .flake3 { animation: ${animated ? 'snow-fall 1.8s ease-in 0.6s infinite' : 'none'}; }
          .flake4 { animation: ${animated ? 'snow-fall 1.8s ease-in 0.9s infinite' : 'none'}; }
          .flake5 { animation: ${animated ? 'snow-fall 1.8s ease-in 1.2s infinite' : 'none'}; }
        `}</style>
        <circle cx="33" cy="40" r="13" fill="#BAE6FD" />
        <circle cx="50" cy="34" r="17" fill="#BAE6FD" />
        <circle cx="67" cy="40" r="11" fill="#BAE6FD" />
        <rect x="20" y="40" width="58" height="14" rx="7" fill="#BAE6FD" />
        {/* Snow flakes */}
        <g className="flake1"><circle cx="30" cy="66" r="3" fill="white" opacity="0.9" /></g>
        <g className="flake2"><circle cx="43" cy="64" r="2.5" fill="white" opacity="0.9" /></g>
        <g className="flake3"><circle cx="56" cy="66" r="3" fill="white" opacity="0.9" /></g>
        <g className="flake4"><circle cx="69" cy="64" r="2.5" fill="white" opacity="0.9" /></g>
        <g className="flake5"><circle cx="37" cy="74" r="2" fill="white" opacity="0.7" /></g>
      </svg>
    </div>
  );
}
