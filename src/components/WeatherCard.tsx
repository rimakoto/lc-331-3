import React from 'react';
import { DailyWeather } from '../types/weather';
import WeatherIcon from './WeatherIcon';
import { getWeatherLabel } from '../utils/weatherColors';

interface WeatherCardProps {
  weather: DailyWeather;
  isToday?: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, isToday = false }) => {
  const getIntensityLabel = (intensity: number) => {
    if (intensity >= 80) return '强';
    if (intensity >= 50) return '中';
    if (intensity >= 20) return '弱';
    return '微';
  };

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 80) return 'text-red-400';
    if (intensity >= 50) return 'text-yellow-400';
    if (intensity >= 20) return 'text-green-400';
    return 'text-blue-400';
  };

  const showIntensity = weather.weatherType === 'rainy' || weather.weatherType === 'thunderstorm';

  return (
    <div
      className={`flex-shrink-0 flex flex-col items-center justify-center px-6 py-2 gap-1
        ${isToday ? 'scale-110' : ''}
      `}
    >
      <div
        className={`font-pixel text-[8px] md:text-[10px] pixel-text-shadow
          ${isToday ? 'text-yellow-300' : 'text-white'}
        `}
      >
        {weather.dayName}
      </div>
      <div
        className="font-pixel text-[6px] md:text-[8px] text-gray-300"
      >
        {weather.date}
      </div>
      <div className="my-1">
        <WeatherIcon type={weather.weatherType} size={2} />
      </div>
      <div className="flex items-center gap-1">
        <div className="font-pixel text-[7px] md:text-[9px] text-white/80">
          {getWeatherLabel(weather.weatherType)}
        </div>
        {showIntensity && (
          <div className={`font-pixel text-[6px] md:text-[8px] ${getIntensityColor(weather.intensity)}`}>
            {getIntensityLabel(weather.intensity)}
          </div>
        )}
      </div>
      <div className="flex items-center gap-1 font-pixel">
        <span className="text-[10px] md:text-[12px] text-red-300 pixel-text-shadow">
          {weather.highTemp}°
        </span>
        <span className="text-[8px] md:text-[10px] text-blue-300/70">
          {weather.lowTemp}°
        </span>
      </div>
    </div>
  );
};

export default WeatherCard;
