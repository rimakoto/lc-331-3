import React from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherColors, getWeatherLabel } from '../utils/weatherColors';
import WeatherIcon from '../components/WeatherIcon';
import WeatherBar from '../components/WeatherBar';
import CitySelector from '../components/CitySelector';
import PixelBackground from '../components/PixelBackground';
import WeatherParticles from '../components/WeatherParticles';
import { useWeatherSound } from '../hooks/useWeatherSound';

export default function Home() {
  const { currentCity, isAutoScroll, toggleAutoScroll, soundEnabled, toggleSound } = useWeatherStore();
  const todayWeather = currentCity.weather[0];
  const colors = getWeatherColors(todayWeather.weatherType);

  useWeatherSound(todayWeather.weatherType, todayWeather.intensity, soundEnabled);

  const handleSoundToggle = () => {
    if (!soundEnabled && typeof document !== 'undefined') {
      document.documentElement.click();
    }
    toggleSound();
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <PixelBackground />
      <WeatherParticles
        weatherType={todayWeather.weatherType}
        intensity={todayWeather.intensity}
        accentColor={colors.accent}
      />

      <div className="relative z-10 flex flex-col h-full">
        <header className="flex items-center justify-between p-4 md:p-6">
          <div className="flex items-center gap-3">
            <div className="font-pixel text-white pixel-text-shadow text-[10px] md:text-sm">
              ☁ 像素天气
            </div>
            <button
              onClick={handleSoundToggle}
              className={`font-pixel text-[8px] md:text-[10px] px-2 py-1 border-2 transition-all
                ${soundEnabled
                  ? 'bg-green-600 border-green-400 text-white'
                  : 'bg-gray-700 border-gray-500 text-gray-300'
                }
              `}
              title={soundEnabled ? '关闭音效' : '开启音效'}
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
          </div>
          <CitySelector />
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-4">
          <div className="flex flex-col items-center gap-4 md:gap-6">
            <div
              className="font-pixel text-white pixel-text-shadow text-xl md:text-3xl lg:text-4xl"
              style={{ color: colors.text }}
            >
              {currentCity.name}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              <div className="scale-150 md:scale-200">
                <WeatherIcon type={todayWeather.weatherType} size={4} />
              </div>

              <div className="flex flex-col items-center md:items-start gap-2">
                <div
                  className="font-pixel text-5xl md:text-7xl lg:text-8xl pixel-text-shadow"
                  style={{ color: colors.accent }}
                >
                  {todayWeather.highTemp}°
                </div>
                <div
                  className="font-pixel text-sm md:text-xl pixel-text-shadow"
                  style={{ color: colors.text }}
                >
                  {getWeatherLabel(todayWeather.weatherType)}
                </div>
                <div
                  className="font-pixel text-[10px] md:text-sm opacity-80"
                  style={{ color: colors.text }}
                >
                  最低 {todayWeather.lowTemp}°
                </div>
              </div>
            </div>

            <div
              className="font-pixel text-[8px] md:text-sm opacity-70 mt-4 animate-pixel-blink"
              style={{ color: colors.text }}
            >
              ◀ 左右滑动查看未来天气 ▶
            </div>
          </div>
        </main>

        <footer className="relative">
          <div
            className="absolute inset-x-0 bottom-full h-8"
            style={{
              background: `linear-gradient(to top, ${colors.bgTo}cc, transparent)`,
            }}
          />

          <div
            className="relative border-t-4 border-b-0 py-3 md:py-4"
            style={{
              backgroundColor: '#0f3460',
              borderColor: colors.accent,
              boxShadow: `0 -4px 0 ${colors.accent}, inset 0 2px 0 ${colors.accent}55`,
            }}
          >
            <div className="flex items-center justify-between px-4 mb-2">
              <div
                className="font-pixel text-[8px] md:text-[10px] pixel-text-shadow"
                style={{ color: colors.accent }}
              >
                未来天气预报
              </div>
              <button
                onClick={toggleAutoScroll}
                className={`font-pixel text-[8px] md:text-[10px] px-3 py-1 border-2 transition-all
                  ${isAutoScroll
                    ? 'bg-green-600 border-green-400 text-white'
                    : 'bg-gray-700 border-gray-500 text-gray-300'
                  }
                `}
              >
                {isAutoScroll ? '● 自动滚动' : '○ 手动模式'}
              </button>
            </div>

            <WeatherBar />

            <div
              className="absolute left-0 right-0 bottom-0 h-1"
              style={{ backgroundColor: colors.accent }}
            />
          </div>
        </footer>
      </div>
    </div>
  );
}
