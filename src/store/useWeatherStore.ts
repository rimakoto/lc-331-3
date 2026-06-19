import { create } from 'zustand';
import { City } from '../types/weather';
import { cities } from '../data/mockWeather';

interface WeatherState {
  cities: City[];
  currentCityId: string;
  currentCity: City;
  isAutoScroll: boolean;
  soundEnabled: boolean;
  setCurrentCity: (cityId: string) => void;
  toggleAutoScroll: () => void;
  setAutoScroll: (value: boolean) => void;
  toggleSound: () => void;
  setSoundEnabled: (value: boolean) => void;
}

export const useWeatherStore = create<WeatherState>((set, get) => ({
  cities,
  currentCityId: cities[0].id,
  currentCity: cities[0],
  isAutoScroll: true,
  soundEnabled: false,
  setCurrentCity: (cityId: string) => {
    const city = get().cities.find(c => c.id === cityId);
    if (city) {
      set({ currentCityId: cityId, currentCity: city });
    }
  },
  toggleAutoScroll: () => set(state => ({ isAutoScroll: !state.isAutoScroll })),
  setAutoScroll: (value: boolean) => set({ isAutoScroll: value }),
  toggleSound: () => set(state => ({ soundEnabled: !state.soundEnabled })),
  setSoundEnabled: (value: boolean) => set({ soundEnabled: value }),
}));
