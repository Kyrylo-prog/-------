import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const emptyState = {
  cities: [],
  lastUpdatedAt: null
};

const normalizeWeather = (payload) => ({
  id: payload.id,
  name: payload.name,
  country: payload.sys?.country,
  coord: payload.coord,
  temp: payload.main?.temp,
  feelsLike: payload.main?.feels_like,
  humidity: payload.main?.humidity,
  pressure: payload.main?.pressure,
  windSpeed: payload.wind?.speed,
  description: payload.weather?.[0]?.description,
  icon: payload.weather?.[0]?.icon,
  updatedAt: Date.now()
});

const storage = createJSONStorage(() => {
  if (typeof window === 'undefined') {
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {}
    };
  }
  return localStorage;
});

export const useWeatherStore = create(
  persist(
    (set, get) => ({
      ...emptyState,
      addCityWeather: (payload) =>
        set((state) => {
          const normalized = normalizeWeather(payload);
          const exists = state.cities.some((city) => city.id === normalized.id);
          return {
            cities: exists
              ? state.cities.map((city) => (city.id === normalized.id ? normalized : city))
              : [normalized, ...state.cities],
            lastUpdatedAt: Date.now()
          };
        }),
      removeCity: (id) =>
        set((state) => ({
          cities: state.cities.filter((city) => city.id !== id),
          lastUpdatedAt: Date.now()
        })),
      replaceAll: (payloads) =>
        set(() => ({
          cities: payloads.map(normalizeWeather),
          lastUpdatedAt: Date.now()
        })),
      getCityById: (id) => get().cities.find((city) => city.id === id) || null,
      reset: () => set(() => emptyState)
    }),
    {
      name: 'weather-cities-storage',
      storage
    }
  )
);

export const selectCities = (state) => state.cities;
